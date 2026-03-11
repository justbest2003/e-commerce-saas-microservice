const swaggerAutogen = require("swagger-autogen");

const doc = {
    info: {
        title: "Auth Service API",
        description: "Automatically generated API documentation",
        version: "1.0.0",
    },
    host: "localhost:6001",
    basePath: "/api",
    schemes: ["http"],
};

const outputFile = "./swagger-output.json";
const endpointsFiles = ["./routes/auth.router.ts"];

swaggerAutogen()(outputFile, endpointsFiles, doc);