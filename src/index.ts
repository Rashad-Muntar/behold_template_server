import createApp from "./app";
const app = createApp()

const port = Number(process.env.PORT || 3000) 
app.listen(port);

console.log(
  `🦊 template server is running at ${app.server?.hostname}:${app.server?.port}`
);
