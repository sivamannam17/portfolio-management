const { Pool } = require("pg");

const pool = new Pool({
  user: "postgres",
  host: "localhost",
  database: "portfolio",
  password: "1717",
  port: 1717
});

module.exports = pool;
