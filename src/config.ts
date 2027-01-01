/**
 * Configuration for the 46elks MCP Server
 *
 * Required environment variables:
 * - ELKS_API_USERNAME: Your 46elks API username
 * - ELKS_API_PASSWORD: Your 46elks API password
 * - ELKS_PHONE_NUMBER: Your 46elks phone number (with country code, e.g., +46...)
 *
 * Optional environment variables:
 * - DRY_RUN: Set to "true" to enable dry run mode (no real SMS sent)
 * - RATE_LIMIT_SMS_PER_MINUTE: Max SMS sends per minute (default: 10)
 * - RATE_LIMIT_QUERIES_PER_MINUTE: Max query tool calls per minute (default: 60)
 * - DAILY_SMS_LIMIT: Max real SMS sends per 24h (default: 50, 0 disables)
 * - SHOW_FULL_PHONE_NUMBERS: Set to "true" to return unmasked numbers to the model
 *
 * DRY_RUN=true is enforced by the server: tool calls cannot switch it off.
 */
interface Config {
  elksUsername: string;
  elksPassword: string;
  elksPhoneNumber: string;
  dryRun: boolean;
}

export const config: Config = {
  elksUsername: process.env.ELKS_API_USERNAME || '',
  elksPassword: process.env.ELKS_API_PASSWORD || '',
  elksPhoneNumber: process.env.ELKS_PHONE_NUMBER || '',
  dryRun: process.env.DRY_RUN === 'true' || process.env.NODE_ENV === 'development',
};

export const validateConfig = (): void => {
  const requiredEnvVars = {
    ELKS_API_USERNAME: config.elksUsername,
    ELKS_API_PASSWORD: config.elksPassword,
    ELKS_PHONE_NUMBER: config.elksPhoneNumber,
  };

  const missingEnvVars = Object.entries(requiredEnvVars)
    .filter(([, value]) => !value)
    .map(([name]) => name);

  if (missingEnvVars.length > 0) {
    throw new Error(
      `Missing required environment variables: ${missingEnvVars.join(', ')}\n` +
        'Please check your MCP client configuration (Claude Desktop config.json or VS Code mcp.json).'
    );
  }

  // Validate phone number format
  if (!config.elksPhoneNumber.startsWith('+')) {
    throw new Error('ELKS_PHONE_NUMBER must include country code (e.g., +46XXXXXXXXX)');
  }
};
