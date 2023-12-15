
import { BaseController } from "../../../../../shared/infra/http/models/BaseController";
import { CommentDetailsMap } from "../../../mappers/commentDetailsMap";
import { DecodedExpressRequest } from "../../../../users/infra/http/models/decodedRequest";
import * as express from 'express'
import {GetCommentsByMemberId} from "./getCommentsByMemberId";
import {GetCommentsByMemberIdRequestDTO} from "./GetCommentsByMemberIdRequestDTO";
import {GetCommentsByMemberIdResponseDTO} from "./getCommentsByMemberIdResponseDTO";

export class GetCommentsByMemberIdController extends BaseController {
    private useCase: GetCommentsByMemberId;

    constructor (useCase: GetCommentsByMemberId) {
        super();
        this.useCase = useCase;
    }

    async executeImpl (req: DecodedExpressRequest, res: express.Response): Promise<any> {

        const dto: GetCommentsByMemberIdRequestDTO = {
            memberId: req.query.memberId,
        }

        try {
            const result = await this.useCase.execute(dto);

            if (result.isLeft()) {
                const error = result.value;

                switch (error.constructor) {
                    default:
                        return this.fail(res, error.getErrorValue().message);
                }

            } else {
                const commentDetails = result.value.getValue();
                return this.ok<GetCommentsByMemberIdResponseDTO>(res, {
                    comments: commentDetails.map((c) => CommentDetailsMap.toDTO(c))
                });
            }

        } catch (err) {
            return this.fail(res, err)
        }
    }
}