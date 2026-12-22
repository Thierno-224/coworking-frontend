export interface UserModel {
  id : number,
  firstName : string,
  lastName : string,
  username : string,
  role : string
}

export interface UpdateUserRequest {
  firstName : string,
  lastName : string,
  username : string
}
