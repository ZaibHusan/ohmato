export const testService = ({ name, quantity }) => {
  return {
    message: `Hello ${name}, welcome to Ohmato!`,
    quantity,
    status: "TEST_SUCCESS",
  };
};