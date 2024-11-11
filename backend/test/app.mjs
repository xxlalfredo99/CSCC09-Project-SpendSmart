import { use, expect } from "chai";
import { createServer } from "http";
import chaiHttp from "chai-http";
const chai = use(chaiHttp);

import { app } from "../app.mjs";
import mongoose from "../configs/db.mjs";
import User from "../models/User.mjs";
import Book from "../models/Book.mjs";
import Budgeting from "../models/Budgeting.mjs";

describe("Testing API", function () {
  let server;
  let agentUser1;
  let agentUser2;
  let userId1;
  let userId2;
  let fakeUserId = '672fef1ddb14be79b812e562'
  let bookId1;
  let fakeBookId = '672feec21184d7c56202adeb';
  let changeAmount = 200;
  let budgetingId1;
  let fakeBudgetingId = '672ffac2b309fe92108249d0';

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

    console.log(userId1);
    console.log(bookId1);
    console.log(budgetingId1);

    // Flush the databases
    await User.deleteMany({});
    console.log('User collection cleared');
    await Book.deleteMany({});
    console.log('Book collection cleared');
    await Budgeting.deleteMany({});
    console.log('Budgeting collection cleared');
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
          userId1 = res.body.user._id;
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
          userId2 = res.body.user._id;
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

  describe("GET /auth/user/", function () {
    it("should return 200 after getting the user info of testuser1", function (done) {
      agentUser1.get("/auth/user/").end((err, res) => {
        expect(res).to.have.status(200);
        done();
      });
    });

    it("should return 200 after getting the user info of testuser2", function (done) {
      agentUser2.get("/auth/user/").end((err, res) => {
        expect(res).to.have.status(200);
        done();
      });
    });

    it("should return 401 for a not logged in user", function (done) {
      chai.request
        .execute(server)
        .get("/auth/user/")
        .end((err, res) => {
          expect(res).to.have.status(401);
          done();
        });
    });
  });

  describe("POST /api/books/", function () {
    it("should return 201 after creating a Book with name 'Tester'", function (done) {
      agentUser1
        .post("/api/books/")
        .send({
          bookName: "Tester",
          userId: userId1,
        })
        .end((err, res) => {
          expect(res).to.have.status(201);
          bookId1 = res.body.newBook._id;
          done();
        });
    });

    it("should return 401 when creating a duplicate Book with name 'Tester'", (done) => {
      agentUser1
        .post("/api/books/")
        .send({
          bookName: "Tester",
          userId: userId1,
        })
        .end((err, res) => {
          if (err) console.error(err);
          expect(res).to.have.status(401);
          done();
        });
    });
    
    it("should return 402 when bookName is missing", (done) => {
      agentUser1
        .post("/api/books/")
        .send({
          userId: userId1,
        })
        .end((err, res) => {
          if (err) console.error(err);
          expect(res).to.have.status(402);
          done();
        });
    });
  });

  describe("GET /api/books/", function () {
    it("should return 201 after suceed to get the books of agentUser1", function (done) {
      agentUser1
        .get("/api/books/")
        .send({
          userId: userId1,
        })
        .end((err, res) => {
          expect(res).to.have.status(201);
          done();
        });
    });

    it("should return 400 and fails to get the books of agentUser1", function (done) {
      agentUser1
        .get("/api/books/")
        .send({
        })
        .end((err, res) => {
          expect(res).to.have.status(408);
          done();
        });
    });
  });

  describe("GET /api/books/:bookId", function () {
    it("should return 201 after suceed to get the book of 'Tester'", function (done) {
      agentUser1
        .get(`/api/books/${bookId1}`)
        .send({
        })
        .end((err, res) => {
          expect(res).to.have.status(201);
          done();
        });
    });

    it("should return 400 and fails to get the books of book of 'Tester'", function (done) {
      agentUser1
        .get(`/api/books/${fakeBookId}`)
        .send({
        })
        .end((err, res) => {
          expect(res).to.have.status(404);
          done();
        });
    });
  });

  describe("POST /api/budgetings/", function () {
    it("should return 201 after creating a Budgeting related to Book 'Tester'", function (done) {
      agentUser1
        .post("/api/budgetings/")
        .send({
          budgetingType: 'Budget',
          goalAmount: 3000,
          refreshTime: 'Monthly',
          relatedBookId: bookId1,
          userId: userId1,
        })
        .end((err, res) => {
          expect(res).to.have.status(201);
          budgetingId1 = res.body.newBudgeting._id;
          done();
        });
    });

    it("should return 400 when missing budgetType to create the Budgeting", (done) => {
      agentUser1
        .post("/api/budgetings/")
        .send({
          goalAmount: 3000,
          refreshTime: "Monthly",
          relatedBookId: bookId1,
          userId: userId1,
        })
        .end((err, res) => {
          if (err) console.error(err);
          expect(res).to.have.status(400);
          done();
        });
    });
    
    it("should return 403 after forbiddened to add the Budgeting", (done) => {
      agentUser1
        .post("/api/budgetings/")
        .send({
          budgetingType: "Budget",
          goalAmount: 3000,
          refreshTime: "Monthly",
          relatedBookId: bookId1,
          userId: userId2,
        })
        .end((err, res) => {
          if (err) console.error(err);
          expect(res).to.have.status(403);
          done();
        });
    });
  });

  describe("GET /api/budgetings/budgets", function () {
    it("should return 202 after suceed to get the budgets of Book 'Tester'", function (done) {
      agentUser1
        .get("/api/budgetings/budgets")
        .send({
          relatedBookId: bookId1,
        })
        .end((err, res) => {
          expect(res).to.have.status(202);
          done();
        });
    });

    it("should return 400 and fails to get the the budgets of Book 'Tester'", function (done) {
      agentUser1
        .get("/api/budgetings/budgets")
        .send({
        })
        .end((err, res) => {
          expect(res).to.have.status(400);
          done();
        });
    });
  });

  describe("GET /api/budgetings/budgets/one", function () {
    it("should return 201 after suceed to get a budget of Book 'Tester'", function (done) {
      agentUser1
        .get("/api/budgetings/budgets/one")
        .send({
          relatedBookId: bookId1,
        })
        .end((err, res) => {
          expect(res).to.have.status(201);
          done();
        });
    });

    it("should return 404 and fails to get a budget from a not existed Book", function (done) {
      agentUser1
        .get("/api/budgetings/budgets/one")
        .send({
          relatedBookId: fakeBookId,
        })
        .end((err, res) => {
          expect(res).to.have.status(404);
          done();
        });
    });
  });

  describe("PATCH /api/budgetings/", function () {
    it("should return 203 after updated all Budgetings related to Book 'Tester'", function (done) {
      agentUser1
        .patch("/api/budgetings/")
        .send({
          changeAmount: changeAmount,
          relatedBookId: bookId1,
          userId: userId1,
        })
        .end((err, res) => {
          if (err) console.error(err);
          expect(res).to.have.status(203);
          done();
        });
    });

    it("should return 401 when missing budgetType to create the Budgeting", (done) => {
      agentUser1
        .patch("/api/budgetings/")
        .send({
          relatedBookId: bookId1,
          userId: userId1,
        })
        .end((err, res) => {
          if (err) console.error(err);
          expect(res).to.have.status(401);
          done();
        });
    });
    
    it("should return 403 after forbiddened to add the Budgeting", (done) => {
      agentUser1
        .patch("/api/budgetings/")
        .send({
          changeAmount: changeAmount,
          relatedBookId: bookId1,
          userId: userId2,
        })
        .end((err, res) => {
          if (err) console.error(err);
          expect(res).to.have.status(403);
          done();
        });
    });
  });

  describe("DELETE /api/budgetings/:budgetingId", function () {
    it("should return 405 after failed to delete from a not existed Budgeting", function (done) {
      agentUser1
        .delete(`/api/budgetings/${fakeBudgetingId}`)
        .send({
          relatedBookId: bookId1,
          userId: userId1,
        })
        .end((err, res) => {
          expect(res).to.have.status(405);
          done();
        });
    });

    it("should return 200 after suceed to delete the book of 'Tester'", function (done) {
      agentUser2
        .delete(`/api/budgetings/${budgetingId1}`)
        .send({
          relatedBookId: bookId1,
          userId: userId1,
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
          done();
        });
    });
  });

  describe("DELETE /api/books/:bookId", function () {
    it("should return 405 after forbiddened to delete the book of 'Tester'", function (done) {
      agentUser1
        .delete(`/api/books/${bookId1}`)
        .send({
          userId: userId2,
        })
        .end((err, res) => {
          expect(res).to.have.status(403);
          done();
        });
    });

    it("should return 200 after suceed to delete the book of 'Tester'", function (done) {
      agentUser2
        .delete(`/api/books/${bookId1}`)
        .send({
          userId: userId1,
        })
        .end((err, res) => {
          expect(res).to.have.status(200);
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