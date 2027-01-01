import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider } from 'styled-components';

import { ChatWorkspace } from '@/components/ChatWorkspace';
import { ConnectionForm } from '@/components/ConnectionForm';
import { useSession } from '@/hooks/useSession';

import { Container } from './App.styled';
import { GlobalStyle } from './styles/GlobalStyle';
import { theme } from './styles/theme';

const queryClient = new QueryClient();

const Session = () => {
  const { connect, disconnect, isConnected, isPending, error } = useSession();

  if (isConnected) return <ChatWorkspace onDisconnect={disconnect} />;

  return (
    <ConnectionForm isLoading={isPending} onConnect={connect} onCancel={disconnect} error={error} />
  );
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider theme={theme}>
      <GlobalStyle />
      <Container>
        <Session />
      </Container>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
