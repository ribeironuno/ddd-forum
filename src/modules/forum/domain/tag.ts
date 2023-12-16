import { AggregateRoot } from "../../../shared/domain/AggregateRoot";
import { UniqueEntityID } from "../../../shared/domain/UniqueEntityID";
import { Result } from "../../../shared/core/Result";
import { Guard, IGuardArgument } from "../../../shared/core/Guard";
import { TagId } from "./tagId";
import { TagName } from "./tagName";

export interface TagProps {
  memberId: UniqueEntityID;
  name: TagName;
}

export class Tag extends AggregateRoot<TagProps> {
  get postTagId(): TagId {
    return TagId.create(this._id).getValue();
  }

  get memberId(): UniqueEntityID {
    return this.props.memberId;
  }

  get name(): TagName {
    return this.props.name;
  }

  private constructor(props: TagProps, id?: UniqueEntityID) {
    super(props, id);
  }

  public static create(props: TagProps, id?: UniqueEntityID): Result<Tag> {
    const guardArgs: IGuardArgument[] = [
      { argument: props.memberId, argumentName: "memberId" },
      { argument: props.name, argumentName: "name" },
    ];

    const guardResult = Guard.againstNullOrUndefinedBulk(guardArgs);

    if (guardResult.isFailure) {
      return Result.fail<Tag>(guardResult.getErrorValue());
    }

    const defaultValues: TagProps = {
      ...props,
    };

    const tag = new Tag(defaultValues, id);
    return Result.ok<Tag>(tag);
  }
}
