import { use, expect } from "chai";
import { createServer } from "http";
import chaiHttp from "chai-http";
const chai = use(chaiHttp);

import { app } from "../app.mjs";
import mongoose from "../configs/db.mjs";
import User from "../models/User.mjs";
import Book from "../models/Book.mjs";

describe("Testing API", function () {
  let server;
  let agentUser1;
  let agentUser2;

  const testUsers = [
    { name: "testuser1", email: "1@gmail.com", password: "testpassword1" },
    { name: "testuser2", email: "2@gmail.com", password: "testpassword2" },
  ];

  before((done) => {
    server = createServer(app);
    server.listen(3000, () => {
      agentUser1 = chai.request.agent(app);
      agentUser2 = chai.request.agent(app);
      done();
    });
    console.log("Server started");
  });

  after(async function() {
    this.timeout(10000);

    server.close();
    agentUser1.close();
    agentUser2.close();

    // Flush the databases
    await User.deleteMany({});
    console.log('User collection cleared');
    await Book.deleteMany({});
    console.log('Book collection cleared');
    await mongoose.connection.close();
    console.log('MongoDB connection closed');
});

  describe("POST /auth/signup/", function () {
    it("should register testuser1 successfully", function (done) {
      chai.request
        .execute(server)
        .post("/auth/signup/")
        .send({ ...testUsers[0], type: "Native" })
        .end((err, res) => {
          if (err) console.error(err);
          expect(res).to.have.status(201);
          done();
        });
    });

    it("should register testuser2 successfully", function (done) {
      chai.request
        .execute(server)
        .post("/auth/signup/")
        .send({ ...testUsers[1], type: "Native" })
        .end((err, res) => {
          if (err) console.error(err);
          expect(res).to.have.status(201);
          done();
        });
    });
  });

  describe("POST /auth/signin/", function () {
    it("should login testuser1 successfully with correct credentials", function (done) {
      agentUser1
        .post("/auth/signin/")
        .send({
          email: testUsers[0].email,
          password: testUsers[0].password,
          type: "Native",
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
          done();
        });
    });

    it("should login testuser2 successfully with correct credentials", function (done) {
      agentUser2
        .post("/auth/signin/")
        .send({
          email: testUsers[1].email,
          password: testUsers[1].password,
          type: "Native",
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
          done();
        });
    });

    it("should not login with incorrect password for testuser1", function (done) {
      chai.request
        .execute(server)
        .post("/auth/signin/")
        .send({
          email: testUsers[0].email,
          password: "wrongpassword",
          type: "Native",
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          done();
        });
    });

    it("should not login with non-existent email", function (done) {
      chai.request
        .execute(server)
        .post("/auth/signin/")
        .send({
          email: "nonexistentemail",
          password: "wrongpassword",
          type: "Native",
        })
        .end((err, res) => {
          expect(res).to.have.status(404);
          done();
        });
    });

    it("should not login with insufficient fields", function (done) {
      chai.request
        .execute(server)
        .post("/auth/signin/")
        .send({
          email: "nonexistentemail",
          password: "wrongpassword",
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          done();
        });
    });
  });

  describe("POST /auth/signout/", () => {
    it("should logout testuser1 successfully", (done) => {
      agentUser1.post("/auth/signout/").end((err, res) => {
        expect(res).to.have.status(200);
        done();
      });
    });

    it("should logout testuser2 successfully", (done) => {
      agentUser2.post("/auth/signout/").end((err, res) => {
        expect(res).to.have.status(200);
        done();
      });
    });
  });
});