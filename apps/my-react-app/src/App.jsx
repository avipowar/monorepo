import { formatdate } from "@myrepo/utils";

function App() {
  return (
    <>
      <div>
        <h1>hello from chaicode team</h1>
        <h3>{formatdate(new Date(), "MM/dd/yyyy")}</h3>
        <h3>heyy i am running</h3>
      </div>
    </>
  );
}

export default App;
