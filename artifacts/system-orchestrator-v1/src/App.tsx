import { Switch, Route, Router as WouterRouter } from 'wouter';
import Entry from '@/pages/Entry';
import SubEntry from '@/pages/SubEntry';
import Confirm from '@/pages/Confirm';
import Transition from '@/pages/Transition';
import Decision from '@/pages/Decision';
import OrchestratorView from '@/pages/OrchestratorView';
import SystemDemo from '@/pages/SystemDemo';

function Router() {
  return (
    <Switch>
      <Route path="/" component={Entry} />
      <Route path="/sub/:group" component={SubEntry} />
      <Route path="/confirm/:pillar" component={Confirm} />
      <Route path="/transition/:pillar" component={Transition} />
      <Route path="/decision" component={Decision} />
      <Route path="/system-orchestrator" component={OrchestratorView} />
      <Route path="/system-demo" component={SystemDemo} />
      <Route>
        <div className="min-h-screen bg-background flex items-center justify-center px-5">
          <p className="text-muted-foreground text-sm">Page not found.</p>
        </div>
      </Route>
    </Switch>
  );
}

export default function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
      <Router />
    </WouterRouter>
  );
}
