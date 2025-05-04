import ReactDOM from 'react-dom/client';
import { ErrorBoundary } from 'react-error-boundary';
import App from './App';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';


ReactDOM.createRoot(document.getElementById('app') as HTMLElement)
    .render(
        <ErrorBoundary fallback={<div>something went wrong</div>}>
            <App/>
        </ErrorBoundary>
    );
