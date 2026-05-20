// config/redis.js

const { createClient } = require("redis");

const client = createClient({
  url: "redis://127.0.0.1:6379",
});

client.on("error", (err) => {
  console.log("Redis Client Error:", err);
});

async function connectRedis() {
  try {
    await client.connect();
    console.log("Redis Connected");
  } catch (error) {
    console.log("Redis Not Connected");
  }
}

module.exports = {
  client,
  connectRedis,
};