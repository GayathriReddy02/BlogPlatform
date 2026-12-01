export interface RegisterRequest {
  displayName: string;
  email: string;
  password: string;
}

export interface RegisterResponse {
    success: boolean;
    data:User;
  message: string;
}


export interface LoginRequest {
  email: string;
  password: string;
}

export interface User {
  id: string;
  displayName: string;
  email: string;
  role: string;
}

export interface LoginResponse {
    success: boolean;
  message: string;
  data:{
    token: string;
  user: User;
  }
}