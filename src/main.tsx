import ReactDOM from 'react-dom/client';
import { ErrorBoundary } from 'react-error-boundary';
import App from './App';


ReactDOM.createRoot(document.getElementById('app') as HTMLElement)
    .render(
        <ErrorBoundary fallback={<div>something went wrong</div>}>
            <App/>
        </ErrorBoundary>
    );
