[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-24ddc0f5d75046c5622901739e7c5dd533143b0c8e959d652212380cedb1ea36.svg)](https://classroom.github.com/a/_RhJkP8O)



<p align="center">
 <img src="https://user-images.githubusercontent.com/6892666/67032637-fc237200-f0e1-11e9-8a46-f5d655e71962.png"/>
</p>
<h1 align="center">DDDForum.com</h1>

<p align="center">
 <a href="https://circleci.com/gh/stemmlerjs/ddd-forum"><img src="https://circleci.com/gh/circleci/circleci-docs.svg?style=svg"></a>
 <a href="#contributors"><img src="https://img.shields.io/badge/all_contributors-2-orange.svg?style=flat-square"></a>
</p>

> A [SOLID](https://khalilstemmler.com/articles/solid-principles/solid-typescript/) hackernews-inspired forum site built with TypeScript using the [clean architecture](https://khalilstemmler.com/articles/software-design-architecture/organizing-app-logic/) and [DDD best practices](https://khalilstemmler.com/articles/domain-driven-design-intro/).

![DDDForum](https://user-images.githubusercontent.com/6892666/67032446-9931db00-f0e1-11e9-894d-7bccd240c851.png)

## About 

DDDForum.com is the application that we build in [solidbook.io - The Software Design and Architecture Handbook](https://solidbook.io). 

## Team's Project Technical Documentation  

You may find a template for the project technical documentation in [docs/readme.md](docs/readme.md)
You should follow this examples as a template for your own work.

## Documentation

[Original Readme file](README-original.md)

[Readme file from dyarleniber](README-dyarleniber.md)


## Running the project

1. Install and start [Docker](https://docs.docker.com/compose/gettingstarted/) if you haven't already.
2. Copy the `.env` template file. Feel free to change passwords and app secrets. 

```bash
cp .env.template .env
```

3. Build and run the image to run the backend services.

```bash
docker-compose up
```

4. Open up an additional console and then run:

```bash
npm run setup:dev
npm run start:both
```

You can visit the app by going to `http://localhost:3000`.

### Demo 

[You can visit the site here](https://dddforum.com).

> `Note`: It's currently deployed on free tier Heroku, which has some undesirable side-effects like shutting off the server during periods of inactivity. So if it's down for you, refresh a couple of times. Thinking about migrating this to a serverless architecture later on.

## Technical Notes (ISEP)

### Tool Dependencies - Very Important!

  This project requires the following tools to be present in your system.

  **Use node version 12.22.12**

  The use of this node version is mandatory
  You an use **nvm** to manage several node version in your system (see https://github.com/nvm-sh/nvm)

  **Python**
  You may have to install **python v2.7** in your system (see https://www.python.org/)
### Using the API

Examples of using the API (without authentication, using postman)

  - Get popular posts:
  GET http://localhost:5001/api/v1/posts/popular

  - Get new posts:
  GET http://localhost:5001/api/v1/posts/recent

  - Get post by slug:
  GET http://localhost:5001/api/v1/posts/?slug=9526372-gosto-muito-de-dd

  - Get comments by slug:
  GET http://localhost:5001/api/v1/comments/?slug=9526372-gosto-muito-de-dd

  - Login
  POST http://localhost:5001/api/v1/users/login
  body:
  {
    "username": "user",
    "password": "password"
  }
  return:
  {
    "accessToken": "...",
    "refreshToken": "..."
  }
  You can then use the "accessToken" for actions that require authentication, by passing the value of the accessToken in a header named "Authentication". For example:
  - Get Me
  GET http://localhost:5001/api/v1/users/me
    Headers[
      ...
      Authorization: accessToken
    ]
  Response:
  {
    "user": {
        "username": "atb",
        "isEmailVerified": false,
        "isAdminUser": false,
        "isDeleted": false
    }
  }

### How to Admin da database
  
  - open browser use localhost:8080
  - use:
    - system: MySQL
    - server: mysql
    - username: tonysoprano
    - pass: 12345678
    - db name: data_dev

### How to Run Tests

  To run tests type: npm run test

  Existing unit tests:
  - src/shared/core/Guard.spec.ts
  - src/modules/forum/domain/postSlug.spec.ts
  - src/modules/forum/domain/services/postService.spec.ts

  The existing tests verify some services in the domain layer. The domain layer has no dependency on the other layers, so there is no need for mocking. The tests can be executed without any dependencies (e.g., database, etc.)

### How to Debug

  - start the services with *docker-compose up*
  - To debug the backend in VSCode go to the tab "Run and Debug", select "Debug TypeScript in Node.js" from the dropdown list and click the play button (this will execute the configuration with the same nsame that is located in the launch.json file (*.vscode/launch.json*))
  - start the front-end with *npm run  start:public*
  - open in browser: *localhost:3000*
 
### API Tests

  These tests are not part of the base project. They were added by the team to test the API. The tests are in the folder *src/api_test*.

  The tests are based on the project https://github.com/jmfiola/jest-api-test-typescript-example. **The tests are executed against the running docker containers as well as the backend**. These must be running. It is not necessary to execute the frontend to run these tests. The tests are executed in sequence, so they are not independent. The tests are executed in the order they are defined in the file (this is why we need to use the *--runInBand* jest option).

  Before running API tests, you must "clear" all the existing data and run the containers and the backend. This will ensure that the system is always at the same state when the tests area executed (i.e., an empty database). The command that runs the API tests is *npm run test:api* and it already does all the necessary steps (see the command in package.json).

  **0. Add Test Report Support**

  npm install jest-html-reporter@3.0.0 --save-dev

  **1. Before Running Tests**

  Start the containers:

    docker-compose up

  Create the database:

    npm run db:create:dev
    npm run migrate:dev 

  And also run the backend:

    npm run start:dev

  **2. Running Tests**

  **a)** To run only API tests (this will delete the database and recreate it, before running the tests; no need for step 3):

    npm run test:api

  A report will be generated in report.html. Coverage report will be generated in coverage/index.html. *Note that coverage report only covers code of the tests, it does not cover code of teh backend executed because we called the API.*

  **b)** To run only unit tests:

    npm run test -- --testPathIgnorePatterns=api

  **3. After Running Tests**

  Stop the backend by hitting Ctrl+C in the terminal where the backend is running.

---

---

---

<h1 align="center">REPORT GROUP 16</h1>

## X. Code Quality and Integration Tests

> Rui Neto (1230211) was the student responsible for this specific concern.

### X.1 Code quality

Code quality is a crucial aspect of software development that directly impacts the reliability, maintainability, and overall success of a project. It refers to the degree to which a codebase adheres to best practices, standards, and is free from defects or errors.

To ensure and maintain code quality, we established and enforced code quality thresholds. These thresholds are predefined criteria or standards that code must meet to be considered acceptable. Setting and enforcing these thresholds helped maintain a healthy codebase by catching issues early.

To complete this process, the chosen tool was **ESLint**.
The following dependencies were included in ```package.json```.

```json
"@typescript-eslint/eslint-plugin": "^5.0.0",
"@typescript-eslint/parser": "^5.0.0",
"eslint": "^6.1.0",
"eslint-detailed-reporter": "^0.9.0",
"eslint-plugin-react": "^7.33.2"
```

**ESLint** is a static code analysis tool that helps identify and fix problems in JavaScript and TypeScript code. It provides configurable rules to enforce coding standards.

Its integration into our development workflow helped create a proactive approach to code quality, aligning with best practices.


#### X.1.1 Code quality rules

The following code is located in file ```.eslintrc.json``` inside root directory. This file is responsible for defining the set of rules needed for the code to be healthy.

```json
{
  "env": {
    "browser": true
  },
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaFeatures": {
      "jsx": true
    },
    "ecmaVersion": 12
  },
  "plugins": [
    "react",
    "@typescript-eslint"
  ],
  "rules": {
    "capitalized-comments": [
      "error",
      "always",
      {
        "ignoreConsecutiveComments": true
      }
    ],
    "eqeqeq": [
      "error",
      "smart"
    ],
    "max-classes-per-file": [
      "error",
      10
    ],
    "getter-return": "error",
    "for-direction": "error",
    "no-duplicate-imports": "error",
    "no-self-compare": "error",
    "no-empty": "error"
  }
}
```

#### X.1.1.1 capitalized-comments

Comments are useful for leaving information for future developers. In order for that information to be useful and not distracting, it is sometimes desirable for comments to follow a particular style. Many developers would agree that a consistent style can improve a project’s maintainability.

This rule aims to enforce a consistent style of comments across the codebase, specifically by requiring a capitalized letter as the first word character in a comment. This rule will not issue warnings when non-cased letters are used.

This rule is set to require a non-lowercase letter at the beginning of comments.

**ignoreConsecutiveComments:** the rule will not report on a comment which violates the rule, as long as the comment immediately follows another comment.

#### X.1.1.2 eqeqeq

It is considered good practice to use the type-safe equality operators === and !== instead of their regular counterparts == and !=. The reason for this is that == and != do type coercion which follows the rather obscure Abstract Equality Comparison Algorithm.

If one of those occurs in an innocent-looking statement such as a == b the actual problem is very difficult to spot.

This rule is aimed at eliminating the type-unsafe equality operators.

**smart** option enforces the use of === and !== except for these cases:

* Comparing two literal values;
* Evaluating the value of typeof;
* Comparing against null.

#### X.1.1.3. max-classes-per-file

Files containing multiple classes can often result in a less navigable and poorly structured codebase. Best practice is to keep each file limited to a single responsibility.

This rule enforces that each file may contain only a particular number of classes and no more.

#### X.1.1.4 getter-return

The get syntax binds an object property to a function that will be called when that property is looked up.

This rule enforces that a return statement is present in property getters.

#### X.1.1.5. for-direction

Enforce "for" loop update clause moving the counter in the right direction

A for loop with a stop condition that can never be reached, such as one with a counter that moves in the wrong direction, will run infinitely. While there are occasions when an infinite loop is intended, the convention is to construct such loops as while loops. More typically, an infinite for loop is a bug.

This rule forbids for loops where the counter variable changes in such a way that the stop condition will never be met. For example, if the counter variable is increasing (i.e. i++) and the stop condition tests that the counter is greater than zero (i >= 0) then the loop will never exit.

#### X.1.1.6. no-duplicate-imports

Using a single import statement per module will make the code clearer because we can see everything being imported from that module on one line.

This rule requires that all imports from a single module that can be merged exist in a single import statement.

#### X.1.1.7. no-self-compare

Comparing a variable against itself is usually an error, either a typo or refactoring error. It is confusing and may potentially introduce a runtime error.

The only time you would compare a variable against itself is when you are testing for NaN. However, it is far more appropriate to use typeof x === 'number' && isNaN(x) or the Number.isNaN function for that use case rather than leaving the reader of the code to determine the intent of self comparison.

This error is raised to highlight a potentially confusing and potentially pointless piece of code. There are almost no situations in which we would need to compare something to itself.

#### X.1.1.8. no-empty

Empty block statements, while not technically errors, usually occur due to refactoring that wasn’t completed. They can cause confusion when reading code.

This rule disallows empty block statements. This rule ignores block statements which contain a comment (for example, in an empty catch or finally block of a try statement to indicate that execution should continue regardless of errors).

### X.1.2 Applying ESLint tool

To use the ESLint tool, we created a script inside ```package.json``` called ```check:code```. This script is resposible for generate an HTML report inside the directory ```./code_quality_artifacts```.

```json
"check:code": "eslint dist -f node_modules/eslint-detailed-reporter/lib/detailed.js -o code_quality_artifacts/eslint_report.html"
```

### X.1.3 Code quality stage addition to pipeline

Now, to check the code quality in the pipeline, we just added the script created before inside ```stage('Code Quality Analysis')```

* If the code matches the rules defined, means that it's healthy so the pipeline proceeds and the report is published.
* If the code is not healthy, the pipeline fails and the report is also published, so the developer can see why it failed and solve the problems.


```pipeline
stage('Code Quality Analysis') {
    when {
        expression { branch != "null" }
    }
    steps {
        echo 'Checking Code Quality...'
        bat 'npm run check:code'
    }
    post {
        success {
            archiveArtifacts 'code_quality_artifacts/**'
            echo 'Code Quality Analyses succeed. Report archived.'
        }
        failure {
            archiveArtifacts 'code_quality_artifacts/**'
            echo 'Code Quality Analyses failed. Report archived.'
        }
    }
}
```
