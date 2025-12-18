import { IsEmail, IsNotEmpty, IsString } from "class-validator";

export class CreateUserRecordDto{
  @IsString()
  @IsNotEmpty()
  name: string;

}