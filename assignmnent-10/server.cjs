const path = require("node:path");
const jsonServer = require("json-server");

const app = jsonServer.create();
const api = jsonServer.router(path.join(__dirname, "db.json"));
const port = process.env.PORT || 3000;

app.use(jsonServer.defaults({ static: path.join(__dirname, "public"), noCors: true }));
app.use(jsonServer.bodyParser);

app.get("/vendor/jquery.js", (request, response) => {
  response.sendFile(require.resolve("jquery/dist/jquery.min.js"));
});
app.get("/vendor/axios.js", (request, response) => {
  const axiosDirectory = path.dirname(require.resolve("axios/package.json"));
  response.sendFile(path.join(axiosDirectory, "dist", "axios.min.js"));
});

app.get("/products", (request, response, next) => {
  if (typeof request.query.q !== "string") return next();

  const query = request.query.q.trim().toLowerCase();
  const products = api.db.get("products").filter((product) => {
    return product.name.toLowerCase().includes(query);
  }).value();
  response.json(products);
});

app.post("/users", (request, response, next) => {
  const email = String(request.body.email || "").trim().toLowerCase();
  const existingUser = api.db.get("users").find({ email }).value();

  if (existingUser) {
    return response.status(409).json({ message: "Email already registered." });
  }

  request.body.email = email;
  next();
});

app.use(api);
app.listen(port, "127.0.0.1", () => {
  console.log(`Assignment 10 running at http://localhost:${port}`);
});
