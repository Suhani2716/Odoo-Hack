const db = require('./db');

const tables = [
  {
    name: "teams",
    query: `
      CREATE TABLE IF NOT EXISTS teams (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100) NOT NULL
      );
    `
  },
  {
    name: "users",
    query: `
      CREATE TABLE IF NOT EXISTS users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100),
        role ENUM('admin','technician','employee'),
        team_id INT,
        FOREIGN KEY (team_id) REFERENCES teams(id)
          ON DELETE SET NULL
      );
    `
  },
  {
    name: "equipment",
    query: `
      CREATE TABLE IF NOT EXISTS equipment (
        id INT AUTO_INCREMENT PRIMARY KEY,
        name VARCHAR(100),
        serial_number VARCHAR(100),
        department VARCHAR(100),
        location VARCHAR(100),
        team_id INT,
        technician_id INT,
        is_scrapped BOOLEAN DEFAULT FALSE,
        FOREIGN KEY (team_id) REFERENCES teams(id),
        FOREIGN KEY (technician_id) REFERENCES users(id)
      );
    `
  },
  {
    name: "maintenance_requests",
    query: `
      CREATE TABLE IF NOT EXISTS maintenance_requests (
        id INT AUTO_INCREMENT PRIMARY KEY,
        subject VARCHAR(255),
        type ENUM('corrective','preventive'),
        equipment_id INT,
        team_id INT,
        assigned_to INT,
        status ENUM('new','in_progress','repaired','scrap') DEFAULT 'new',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (equipment_id) REFERENCES equipment(id),
        FOREIGN KEY (team_id) REFERENCES teams(id),
        FOREIGN KEY (assigned_to) REFERENCES users(id)
      );
    `
  }
];

(async () => {
  for (const table of tables) {
    await new Promise((resolve, reject) => {
      db.query(table.query, err => {
        if (err) {
          console.error(`Error creating ${table.name}:`, err);
          reject(err);
        } else {
          console.log(`Table '${table.name}' ready`);
          resolve();
        }
      });
    });
  }
  console.log("Database schema initialized successfully");
})();
