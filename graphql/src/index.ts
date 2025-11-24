import express from 'express';
import { graphqlHTTP } from 'express-graphql';
import cors from 'cors';
import { schema } from './schema';

const app = express();
const PORT = 3003;

app.use(cors());

app.use('/graphql', graphqlHTTP({
  schema: schema,
  graphiql: true
}));

app.listen(PORT, () => {
  console.log(`Serviço GraphQL rodando na porta ${PORT}`);
  console.log(`GraphiQL disponível em: http://localhost:${PORT}/graphql`);
});

