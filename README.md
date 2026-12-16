# Full Stack Development (FSD) - 3rd Semester Lab

B.Tech 2nd Year (3rd Semester) Full Stack Development Lab experiments using **Node.js**, **Express.js**, **GraphQL**, and **MongoDB**.

## List of Experiments

| Exp. No. | Experiment Title | Location |
| :--- | :--- | :--- |
| **1** | Custom `EventEmitter` (`greet` / `exit`), DOM-like event simulation, and Event Loop visualization (`setTimeout`, `setImmediate`, `process.nextTick`) | [Exp-01/](./Exp-01) (also see [multiplelistner.js](./multiplelistner.js)) |
| **2** | Perform CRUD operations on files using `fs` module | [Exp-02/fs_crud.js](./Exp-02/fs_crud.js) (also see [fs.js](./fs.js)) |
| **3** | Basic HTTP server using `http.createServer()` responding with `"Hello World"`, headers, and status code | [Exp-03/server.js](./Exp-03/server.js) (also see [HTTPserver.js](./HTTPserver.js)) |
| **4** | Basic GraphQL API using `express-graphql` | [graph.js](./graph.js) |
| **5** | Handle `GET`, `POST`, `PUT`, `DELETE` routes in Node.js | [Exp-05/crud_routes.js](./Exp-05/crud_routes.js) (also see [http.js](./http.js)) |
| **6** | Express.js server serving separate HTML files (`/`, `/about`, `/contact`) using `fs` module | [Exp-06/](./Exp-06) |
| **7** | MongoDB setup & creating `studentDB` database with `students` collection | [Exp-07-08/](./Exp-07-08) |
| **8** | MongoDB CRUD queries on `studentDB.students` (`insertMany`, `find` age > 20, `$set`, `deleteOne`) | [Exp-07-08/](./Exp-07-08) |
| **9** | Student REST API using Express & MongoDB (`POST`, `GET`, `PUT`, `DELETE /students`) | [Student-API/](./Student-API) |
| **10** | Clean MongoDB + Express GitHub repo with `README.md`, `.gitignore`, and structured folders | [Student-API/](./Student-API), [.gitignore](./.gitignore) |

## Quick Start

```bash
# Install root dependencies (Express, GraphQL)
npm install

# Run Experiment 1
node Exp-01/part1_custom_emitter.js
node Exp-01/part2_dom_events.js
node Exp-01/part3_event_loop.js

# Run Experiment 2
node Exp-02/fs_crud.js

# Run Experiment 3
node Exp-03/server.js

# Run Experiment 4 (existing)
node graph.js

# Run Experiment 5
node Exp-05/crud_routes.js

# Run Experiment 6
node Exp-06/server.js
```

For Experiments 7–10, check the `README.md` inside [Exp-07-08](./Exp-07-08/README.md) and [Student-API](./Student-API/README.md).
