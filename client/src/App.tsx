import { Route, Switch } from "wouter";
import Portfolio from "@/pages/Portfolio";
import NotFound from "@/pages/not-found";
import ParticleBackground from "@/components/3d/ParticleBackground";

function App() {
  return (
    <>
      {/* Global particle background rendered here */}
      <ParticleBackground />
      <Switch>
        <Route path="/" component={Portfolio} />
        <Route component={NotFound} />
      </Switch>
    </>
  );
}

export default App;
