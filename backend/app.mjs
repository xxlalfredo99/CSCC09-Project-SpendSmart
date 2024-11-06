import express from "express";
import path from 'path';
import { fileURLToPath } from 'url';
import session from "express-session";
import { parse, serialize } from "cookie";
import { compare, genSalt, hash } from "bcrypt";
import { readFileSync } from "fs";
import { createServer } from "https";
import validator from "validator";
import expressLongpoll from "express-longpoll";

// const __filename = fileURLToPath(import.meta.url);
// const __dirname = path.dirname(__filename);


const PORT = 3000;

const express = require('express');
const app = express();

const cron = require('node-cron');

const mongoose = require('mongoose');

const uri = "mongodb+srv://app:SpendSmartC09@cluster0.ucoo5.mongodb.net/";

mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("MongoDB connected successfully"))
  .catch((err) => console.error("MongoDB connection error:", err));

const budgetings = mongoose.model('budgetings', {
    type: { type: String, required: true },
    limit: { type: Number, required: true },
    currentAmount: { type: Number, default: 0 },
    reset: { type: String, required: true },
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'books' },
  });

const transcripts = mongoose.model('tarnscripts', {
    amount: { type: Number, required: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    bookId: { type: mongoose.Schema.Types.ObjectId, ref: 'books' },
  });


// import multer from "multer";
// const upload = multer({ dest: 'uploads/' });

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.use(
    session({
      secret: "SpendSmart",
      resave: false,
      saveUninitialized: true,
      cookie: { 
        httpOnly: true, // prevent the session cookie from being read by Javascript onn the browser
        secure: false,  // prevent the cookie to be sent with http, should be set to true when https is enabled
        samesite: 'strict' // prevent the cookie from being sent with cross-domain requests, should be set to lax when frontend is served on different domain
      }
    })
  );

app.use(function (req, res, next) {
    let cookies = parse(req.headers.cookie || "");
    console.log("HTTP request", req.session.username, req.method, req.url, req.body);
    next();
});

const checkUsername = function(req, res, next) {
    if (!validator.isAlphanumeric(req.body.username)) return res.status(400).end("bad input");
    next();
};

const checkCategory = function(req, res, next) {
  if (!validator.isAlphanumeric(req.body.category)) return res.status(400).end("bad input");
  next();
};

const checkChangeAmount = function(req, res, next) {
    if (!validator.isAlphanumeric(req.body.changeAmount)) return res.status(400).end("bad input");
    next();
};

const checkDate = function(req, res, next) {
  if (!validator.isAlphanumeric(req.body.date)) return res.status(400).end("bad input");
  next();
};

const checkFilter = function(req, res, next) {
  if (!validator.isAlphanumeric(req.body.nationality) || !validator.isAlphanumeric(req.body.agerange)) return res.status(400).end("bad input");
  next();
};
  
const sanitizeTranscript = function(req, res, next) {
    req.body.amount = validator.escape(req.body.amount);
    req.body.name = validator.escape(req.body.name);
    req.body.category = validator.escape(req.body.category);
    next();
}

const sanitizeBudgeting = function(req, res, next) {
    req.body.type = validator.escape(req.body.type);
    req.body.limit = validator.escape(req.body.limit);
    //req.body.category = validator.escape(req.body.category);
    req.body.reset = validator.escape(req.body.reset);
    next();
}
  
const checkId = function(req, res, next) {
    if (!validator.isAlphanumeric(req.params.id)) return res.status(400).end("bad input");
    next();
};

const checkUserId = function(req, res, next) {
  if (!validator.isAlphanumeric(req.params.userId)) return res.status(400).end("bad input");
  next();
};

const checkBookId = function(req, res, next) {
    if (!validator.isAlphanumeric(req.params.bookId)) return res.status(400).end("bad input");
    next();
  };

const checkTranscriptId = function(req, res, next) {
    if (!validator.isAlphanumeric(req.params.transcriptId)) return res.status(400).end("bad input");
    next();
  };

app.use(express.static("static"));

function isUser(req, res, next) {
  if (!req.session.userId || !req.session.transcriptOwner) return res.status(401).end("access denied");
  next();
};

// Authentication

function isAuthenticated(req, res, next) {
    if (!req.session.username) return res.status(401).end("access denied");
    next();
  };
  
// // curl -H "Content-Type: application/json" -X POST -d '{"username":"alice","password":"alice"}' -c cookie.txt localhost:3000/signup/
// app.post("/signup/", checkUsername, function (req, res, next) {
//     // extract data from HTTP request
//     if (!("username" in req.body))
//       return res.status(400).end("username is missing");
//     if (!("password" in req.body))
//       return res.status(400).end("password is missing");
//     let username = req.body.username;
//     let password = req.body.password;
//     let nationality = "Worldwide";
//     // check if user already exists in the database
//     users.findOne({ _id: username }, function (err, user) {
//       if (err) return res.status(500).end(err);
//       if (user)
//         return res.status(409).end("username " + username + " already exists");
//       // generate a new salt and hash
//       genSalt(10, function (err, salt) {
//         hash(password, salt, function (err, hash) {
//           // insert new user into the database
//           users.update(
//             { _id: username },
//             { _id: username, hash: hash, age: -1, nationality: nationality },
//             { upsert: true },
//             function (err) {
//               if (err) return res.status(500).end(err);
//               return res.json(username);
//             }
//           );
//         });
//       });
//     });
//   });
  
// // curl -H "Content-Type: application/json" -X POST -d '{"username":"alice","password":"alice"}' -c cookie.txt localhost:3000/signin/
// app.post("/signin/", checkUsername, function (req, res, next) {
//     // extract data from HTTP request
//     if (!("username" in req.body))
//       return res.status(400).end("username is missing");
//     if (!("password" in req.body))
//       return res.status(400).end("password is missing");
//     let username = req.body.username;
//     let password = req.body.password;
//     // retrieve user from the database
//     users.findOne({ _id: username }, function (err, user) {
//       if (err) return res.status(500).end(err);
//       if (!user) return res.status(401).end("access denied");
//       compare(password, user.hash, function (err, valid) {
//         if (err) return res.status(500).end(err);
//         if (!valid) return res.status(401).end("access denied");
//         // start a session
//         req.session.username = username;
//         res.setHeader(
//           "Set-Cookie",
//           serialize("username", username, {
//             path: "/",
//             maxAge: 60 * 60 * 24 * 7, // 1 week in number of seconds
//           })
//         );
//         return res.json(username);
//       });
//     });
//   });
  
// // curl -b cookie.txt -c cookie.txt http://localhost:3000/signout/
// app.get("/signout/", function (req, res, next) {
//     req.session.destroy();
//     res.setHeader(
//       "Set-Cookie",
//       serialize("username", "", {
//         path: "/",
//         maxAge: 60 * 60 * 24 * 7, // 1 week in number of seconds
//       })
//     );
//     return res.redirect("/");
//   });

// // Create

// app.post("/api/books/", isAuthenticated, function (req, res, next) {
//     let userId = req.session.username;
//     let sharedId;
//     let date = req.body.date;
//     books.insert({ ownerId: userId, dateCreated: date }, function (err, book) {
//         if (err) return res.status(500).end(err);
//         return res.json(book);
//     });
//   });

const longpoll = expressLongpoll(app);
longpoll.create("/api/update/");
process.setMaxListeners(0);

app.post("/api/transcripts/", isAuthenticated, sanitizeTranscript, function (req, res, next) {
    books
        .findOne( {bookId: req.session.bookId } )
        .then(async function (err, book) {
            if (err) return res.status(500).end(err);
            if (!book) {
                return res
                .status(404)
                .end("Book id:" + req.params.id + " does not exists");
            }
            if (book.OwnerId != req.session.username){
                return res.status(403).end("forbidden");
            }

            let amount = req.body.amount;
            let name = req.body.name;
            let category = req.body.category;
            let bookId = req.session.bookId;
            
            const newTranscript = new transcripts({
            amount,
            name,
            category,
            bookId,
            });
            await newTranscript.save(function (err, newTranscript) {
                if (err) return res.status(500).json({ error: 'Failed to add the transcript' });
            });
            return res.status(201).json(newTranscript);
        });
    let cost = req.body.cost;
    let name = req.body.name;
    let category = req.body.category;
    let specification = null;
    if (category == "others"){
        specification = req.body.specification;
    }
    let date = req.body.date;
    transcripts.insert({ cost: cost, name: name, category: category, specification: specification, date: date, userId: req.session.username }, function (err, transcript) {
        if (err) return res.status(500).end(err);
        longpoll.publish("/api/update/", transcript);
        return res.json(transcript);
    });
  });

app.post("/api/budgetings/", isAuthenticated, sanitizeBudgeting, function (req, res, next) {
    return new Promise(function(resolve, reject){
        books
        .findOne( {bookId: req.session.bookId } )
        .then(async function (err, book) {
            if (err) return res.status(500).end(err);
            if (!book) {
                return res
                .status(404)
                .end("Book id:" + req.params.id + " does not exists");
            }
            if (book.OwnerId != req.session.username){
                return res.status(403).end("forbidden");
            }

            let type = req.body.type;
            let limit = req.body.limit;
            //let category = req.body.category;
            let reset = req.body.reset;
            let bookId = req.session.bookId;
            
            const newBudgeting = new budgetings({
            type,
            limit,
            currentAmount: currentAmount || 0,
            reset,
            bookId,
            });
            await newBudgeting.save(function (err, newBudgeting) {
                if (err) return res.status(500).json({ error: 'Failed to add the budgeting' });
            });
            return res.status(201).json(newBudgeting);
        });
    })
  });

// Read

// app.get("/api/transcripts/", function (req, res, next) {
//     transcripts
//         .find({ userId: req.session.username })
//         .sort({createdAt: 1})
//         .exec(function (err, transcripts) {
//             if (err) return res.status(500).end(err);
//             return res.json(transcripts);
//         });
//   });

// app.get("/api/:userId/transcripts/", checkUserId, function (req, res, next) {
//     transcripts
//         .find({ userId: req.params.userId })
//         .sort({createdAt: 1})
//         .exec(function (err, transcripts) {
//             if (err) return res.status(500).end(err);
//             return res.json(transcripts);
//         });
//   });

// app.get("/api/:userId/category/transcripts/", checkUserId, checkCategory, function (req, res, next) {
//     transcripts
//         .find({ userId: req.params.userId, category: req.body.category })
//         .sort({createdAt: 1})
//         .exec(function (err, transcripts) {
//             if (err) return res.status(500).end(err);
//             return res.json(transcripts);
//         });
//   });

// app.get("/api/all/transcripts/", function (req, res, next) {
//     transcripts
//         .find({  })
//         .sort({createdAt: 1})
//         .exec(function (err, transcripts) {
//             if (err) return res.status(500).end(err);
//             return res.json(transcripts);
//         });
//   });

// app.get("/api/all/category/transcripts/", checkCategory, function (req, res, next) {
//     transcripts
//         .find({ category: req.body.category })
//         .sort({createdAt: 1})
//         .exec(function (err, transcripts) {
//             if (err) return res.status(500).end(err);
//             return res.json(transcripts);
//         });
//   });

// app.get("/api/category/transcripts/", checkCategory, function (req, res, next) {
//     transcripts
//         .find({ userId: req.session.username, category: req.body.category })
//         .sort({createdAt: 1})
//         .exec(function (err, transcripts) {
//             if (err) return res.status(500).end(err);
//             return res.json(transcripts);
//         });
//   });

// app.get("/api/transcripts/:id/", checkId, function (req, res, next) {
//     transcripts.findOne({ _id: req.params.id}, function (err, transcript) {
//             if (err) return res.status(500).end(err);
//             if (!transcript)
//                 return res
//                 .status(404)
//                 .end("Transcript id:" + req.params.id + " does not exists");
//             return res.json(transcript);
//     });
//   });

// app.get("/api/users/", function (req, res, next) {
//     users
//         .find({ _id: req.session.username })
//         .sort({createdAt: 1})
//         .exec(function (err, user) {
//             if (err) return res.status(500).end(err);
//             return res.json(user);
//         });
//   });

// app.get("/api/users/:id", checkId, function (req, res, next) {
//     users
//         .find({ _id: req.params.id })
//         .sort({createdAt: 1})
//         .exec(function (err, user) {
//             if (err) return res.status(500).end(err);
//             return res.json(user);
//         });
//   });

// app.get("/api/all/users/", function (req, res, next) {
//     users
//         .find({  })
//         .sort({createdAt: 1})
//         .exec(function (err, user) {
//             if (err) return res.status(500).end(err);
//             return res.json(user);
//         });
//   });

// app.get("/api/filtered/users/", checkId, checkFilter, function (req, res, next) {
//     let agerange = req.body.agerange;
//     let age_range;
//     if (agerange == "Children"){
//         age_range = { $gte: 0, $lte: 8 };
//     }
//     else if (agerange == "Teenagers"){
//         age_range = { $gte: 9, $lte: 17 };
//     }
//     else if (agerange == "Adults"){
//         age_range = { $gte: 18 };
//     }
//     else if (agerange == "ALL"){
//         age_range = { $gte: -1 };
//     }

//     users
//         .find({ age: age_range, nationality: req.body.nationality })
//         .sort({createdAt: 1})
//         .exec(function (err, user) {
//             if (err) return res.status(500).end(err);
//             return res.json(user);
//         });
//   });

app.get("/api/budgetings/budget/", function (req, res, next) {
    return new Promise(function(resolve, reject){
        budgetings
        .findOne({ bookId: req.session.bookId, type: "budget" })
        .sort({ createdAt: 1 })
        .then(function (err, budget) {
            if (err) return res.status(500).end(err);
            return res.json(budget);
        });
    })
  });

app.get("/api/budgetings/all/budget/", function (req, res, next) {
    return new Promise(function(resolve, reject){
        budgetings
        .find({ bookId: req.session.bookId, type: "budget" })
        .sort({ createdAt: 1 })
        .then(function (err, budgets) {
            if (err) return res.status(500).end(err);
            return res.json(budgets);
        });
    })
  });

app.get("/api/budgetings/goal/", function (req, res, next) {
    return new Promise(function(resolve, reject){
        budgetings
        .findOne({ bookId: req.session.bookId, type: "goal" })
        .sort({ createdAt: 1 })
        .then(function (err, goal) {
            if (err) return res.status(500).end(err);
            return res.json(goal);
        });
    })
  });

app.get("/api/budgetings/all/goal/", function (req, res, next) {
    return new Promise(function(resolve, reject){
        budgetings
        .find({ bookId: req.session.bookId, type: "goal" })
        .sort({ createdAt: 1 })
        .then(function (err, goals) {
            if (err) return res.status(500).end(err);
            return res.json(goals);
        });
    })
  });

// Update

// app.patch("/api/users/:id/", isAuthenticated, checkId, function (req, res, next) {
//     users.findOne({ _id: req.params.id }, function (err, user) {
//         if (err) return res.status(500).end(err);
//         if (!user)
//             return res
//             .status(404)
//             .end("User id:" + req.params.id + " does not exists");
//         if (req.body.action == "age"){
//             users.update(
//                 { _id: user.username },
//                 { age: age },
//                 function (err) {
//                   if (err) return res.status(500).end(err);
//                   return res.json(age);
//                 }
//             );
//         }  
//         else if (req.body.action == "nationality"){
//             users.update(
//                 { _id: user.username },
//                 { nationality: nationality },
//                 function (err) {
//                   if (err) return res.status(500).end(err);
//                   return res.json(nationality);
//                 }
//             );
//         }
//         else if (req.body.action == "both"){
//             users.update(
//                 { _id: user.username },
//                 { age: age, nationality: nationality },
//                 function (err) {
//                   if (err) return res.status(500).end(err);
//                   return res.json(username);
//                 }
//             );
//         }
//         return res.json(user);
//     });
//   });

// app.patch("/api/transcripts/:id/", isAuthenticated, checkId, function (req, res, next) {
//     transcripts.findOne({ _id: req.params.id }, function (err, transcript) {
//         if (err) return res.status(500).end(err);
//         if (!transcript)
//             return res
//             .status(404)
//             .end("Transcript id:" + req.params.id + " does not exists");
//         transcripts.update(
//             { _id: transcript._id },
//             { cost: req.body.cost, name: req.body.name, genre: req.body.genre },
//             function (err) {
//                 if (err) return res.status(500).end(err);
//                 return res.json(age);
//             }
//         );
//         return res.json(transcript);
//     });
//   });

app.patch("/api/budgetings/", isAuthenticated, checkId, checkChangeAmount, function (req, res, next) {
    return new Promise(function(resolve, reject){
        books
        .findOne( {bookId: req.session.bookId } )
        .then(function (err, book) {
            if (err) return res.status(500).end(err);
            if (!book) {
                return res
                .status(404)
                .end("Book id:" + req.params.id + " does not exists");
            }
            if (book.OwnerId != req.session.username){
                return res.status(403).end("forbidden");
            }
            budgetings.find({}, function (err, budgetings) {
                if (err) return res.status(500).end(err);
                budgetings.forEach(async function (err, budgeting){
                    budgeting.currentAmount = budgeting.currentAmount + req.body.changeAmount;
                    await budgeting.save(function (err, updatedBudgeting) {
                        if (err) return res.status(500).end(err);
                        res.json(updatedBudgeting);
                    });
                });
            });
        });
    })
});

cron.schedule('0 0 * * *', async () => {
    budgetings.find({}, function (err, budgetings) {
        if (err) return res.status(500).end(err);
        budgetings.forEach(async function(budgeting){
            const date = newDate();
            if((budgeting.type == "monthly" && date.getDate() == 1) || (budgeting.type == "yearly" && date.getDate() == 1 && date.getMonth() == 0)){
                budgeting.currentAmount = 0;
                await budgeting.save(function (err, updatedBudgeting) {
                    if (err) return res.status(500).end(err);
                    res.json(updatedBudgeting);
                });
            }
        });
    });
});

// Delete

// app.delete("/api/transcripts/:id/", isAuthenticated, checkId, function (req, res, next) {
//     transcripts.findOne({ _id: req.params.id }, function (err, transcript) {
//         if (err) return res.status(500).end(err);
//         if (!transcript)
//             return res
//             .status(404)
//             .end("Transcript id:" + req.params.id + " does not exists");
//         if (req.session.username !== transcript.userId)
//             return res.status(403).end("forbidden");
//         transcripts.remove({ _id: transcript._id }, { multi: false }, function (err, num) {
//             res.json(transcript);
//         });
//     });
//   });

// app.delete("/api/users/:id/", isAuthenticated, checkId, function (req, res, next) {
//     users.findOne({ _id: req.params.id }, function (err, user) {
//         if (err) return res.status(500).end(err);
//         if (!user)
//             return res
//             .status(404)
//             .end("User id:" + req.params.id + " does not exists");
//         if (req.session.username !== user._id)
//             return res.status(403).end("forbidden");
//         users.remove({ _id: user._id }, { multi: false }, function (err, num) {
//             res.json(user);
//         });
//     });
//   });

app.delete("/api/budgets/:id/", isAuthenticated, checkId, function (req, res, next) {
    return new Promise(function(resolve, reject){
        books
        .findOne( {bookId: req.session.bookId } )
        .then(function (err, book) {
            if (err) return res.status(500).end(err);
            if (!book) {
                return res
                .status(404)
                .end("Book id:" + req.params.id + " does not exists");
            }
            if (book.OwnerId != req.session.username){
                return res.status(403).end("forbidden");
            }
            budgetings
            .deleteOne({ _id: req.params.id })
            .then(function(deletedBudgetting){
                return res.json(deletedBudgetting);
            })
            .catch(function(){
                return res.status(500).json({ error: 'Failed to delete the budgeting' });
            })
        });
    })
  });


const privateKey = readFileSync( 'server.key' );
const certificate = readFileSync( 'server.crt' );
const config = {
    key: privateKey,
    cert: certificate
};

createServer(config, app).listen(PORT, function (err) {
    if (err) console.log(err);
    else console.log("HTTPS server on https://localhost:%s", PORT);
});
  