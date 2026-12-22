declare module './App.jsx' {
  import { ReactElement } from 'react';
  const App: () => ReactElement;
  export default App;
}

declare module './App' {
  import { ReactElement } from 'react';
  const App: () => ReactElement;
  export default App;
}