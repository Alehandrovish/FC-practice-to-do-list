import express from "express";
import cors from "cors";
import sql3 from "sqlite3";

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const dataBase = new sql3.Database("./database.db", (err) => {
  if (err) {
    console.error("❌Помилка при підключенні до бази даних:", err.message);
  } else {
    console.log("✅ Підключено до SQLite бази даних");
  }
});

dataBase.run(
  `CREATE TABLE IF NOT EXISTS toDoTable (id INTEGER PRIMARY KEY, tasks TEXT, completed BOOL DEFAULT false)`,
  (err) => {
    if (err) {
      console.log("❌Помилка при створенні таблиці", err.message);
    } else {
      console.log("✅ Таблиця toDoTable створена");
    }
  }
);

app.get("/getTasks", (req, res) => {
  dataBase.all(`SELECT * FROM toDoTable`, [], (err, tasks) => {
    if (err) {
      console.log("❌Помилка при отриманні задач", err.message);
    } else {
      console.log("✅ Задачі були отримані");
      res.json(tasks);
    }
  });
});

app.put("/addTask", (req, res) => {
  const { task } = req.body;
  dataBase.run(`INSERT INTO toDoTable (tasks) VALUES (?)`, [task], (err) => {
    if (err) {
      console.log("❌Помилка при доданні задачі", err.message);
    } else {
      console.log(`✅ Задача "${task}" додана `);
    }
  });
});

app.delete("/deleteTask", (req, res) => {
  const { id } = req.body;
  dataBase.run(`DELETE FROM toDoTable WHERE id = ?`, [id], (err) => {
    if (err) {
      console.log(`❌Помилка при видаленні задачі з id ${id}`, err.message);
    } else {
      console.log(`✅ Задача з id ${id} видалена`);
    }
  });
});

app.post("/toggleTask", (req, res) => {
  const { id, status } = req.body;
  dataBase.run(
    `UPDATE toDoTable SET completed=? WHERE id=?`,
    [status, id],
    (err) => {
      if (err) {
        console.log(
          `❌Помилка при заміні значення completed задачі з id ${id}`,
          err.message
        );
      } else {
        console.log(`✅ Задача з id ${id} змінила стан completed`);
      }
    }
  );
});

app.listen(PORT, () => {
  console.log(`✅ Сервер запущено на http://localhost:${PORT}`);
});
