import express from 'express';
import {userRouter} from '../../../../modules/users/infra/http/routes';
import {memberRouter, commentRouter} from '../../../../modules/forum/infra/http/routes';
import {postRouter} from '../../../../modules/forum/infra/http/routes/post';
import {swaggerOptions} from '../../../../../swagger-config'; // Adjust the path based on your actual file
import swaggerJson = require('swagger-jsdoc');
import swaggerUi = require('swagger-ui-express');

const v1Router = express.Router();

v1Router.get('/', (req, res) => {
  return res.json({message: 'Yo! we\'re up'});
});

const swaggerSpecs = swaggerJson(swaggerOptions);

v1Router.use('/users', userRouter);
v1Router.use('/members', memberRouter);
v1Router.use('/posts', postRouter);
v1Router.use('/comments', commentRouter);
v1Router.use('/swagger-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpecs));

export {v1Router};