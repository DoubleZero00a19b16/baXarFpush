import { PropsWithChildren } from "react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { store } from "../stores/store";

type TestProvidersProps = PropsWithChildren<{
  route?: string;
}>;

const TestProviders = ({ children, route = "/" }: TestProvidersProps) => {
  return (
    <Provider store={store}>
      <MemoryRouter initialEntries={[route]}>{children}</MemoryRouter>
    </Provider>
  );
};

export default TestProviders;
