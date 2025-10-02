import Redis, { RedisOptions } from "ioredis"

// Redis is optional for akadja project - only initialize if URL is provided
let redis: Redis | null = null

const redisUrl = process.env.REDIS_URL

if (redisUrl) {
  const redisUrlParts = new URL(redisUrl)
  const redisOptionsFromUrl: RedisOptions = {
    host: redisUrlParts.hostname,
    port: parseInt(redisUrlParts.port),
    username: redisUrlParts.username || undefined,
    password: redisUrlParts.password || undefined,
    tls:
      redisUrlParts.protocol === "rediss:"
        ? {
            rejectUnauthorized: false,
          }
        : undefined,
  }
  redis = new Redis(redisOptionsFromUrl)
}

export { redis }
