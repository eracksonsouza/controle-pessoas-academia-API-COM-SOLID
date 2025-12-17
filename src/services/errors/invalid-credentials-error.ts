export class InvalidCredentialsError extends Error {
  constructor() {
    //o uso do super chama o construtor da classe pai (Error) 
    // e vai definir a mensagem de erro como "Invalid Credentials."
    super("Invalid Credentials.");
  }
}
