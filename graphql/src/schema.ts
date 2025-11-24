import { GraphQLObjectType, GraphQLString, GraphQLInt, GraphQLList, GraphQLSchema, GraphQLNonNull, GraphQLInputObjectType } from 'graphql';
import { repositorio } from '../../shared/models';
import { gerarId } from '../../shared/utils';

// Tipos GraphQL com anotações explícitas para evitar referências circulares
const UsuarioType: GraphQLObjectType = new GraphQLObjectType({
  name: 'Usuario',
  fields: () => ({
    id: { type: GraphQLString },
    nome: { type: GraphQLString },
    idade: { type: GraphQLInt },
    playlists: {
      type: new GraphQLList(PlaylistType),
      resolve(parent) {
        return repositorio.listarPlaylistsPorUsuario(parent.id);
      }
    }
  })
});

const MusicaType: GraphQLObjectType = new GraphQLObjectType({
  name: 'Musica',
  fields: () => ({
    id: { type: GraphQLString },
    nome: { type: GraphQLString },
    artista: { type: GraphQLString },
    playlists: {
      type: new GraphQLList(PlaylistType),
      resolve(parent) {
        return repositorio.listarPlaylistsPorMusica(parent.id);
      }
    }
  })
});

const PlaylistType: GraphQLObjectType = new GraphQLObjectType({
  name: 'Playlist',
  fields: () => ({
    id: { type: GraphQLString },
    nome: { type: GraphQLString },
    usuarioId: { type: GraphQLString },
    usuario: {
      type: UsuarioType,
      resolve(parent) {
        return repositorio.obterUsuario(parent.usuarioId);
      }
    },
    musicasIds: { type: new GraphQLList(GraphQLString) },
    musicas: {
      type: new GraphQLList(MusicaType),
      resolve(parent) {
        return repositorio.listarMusicasPorPlaylist(parent.id);
      }
    }
  })
});

// Input Types
const UsuarioInput = new GraphQLInputObjectType({
  name: 'UsuarioInput',
  fields: {
    nome: { type: new GraphQLNonNull(GraphQLString) },
    idade: { type: new GraphQLNonNull(GraphQLInt) }
  }
});

const UsuarioUpdateInput = new GraphQLInputObjectType({
  name: 'UsuarioUpdateInput',
  fields: {
    nome: { type: GraphQLString },
    idade: { type: GraphQLInt }
  }
});

const MusicaInput = new GraphQLInputObjectType({
  name: 'MusicaInput',
  fields: {
    nome: { type: new GraphQLNonNull(GraphQLString) },
    artista: { type: new GraphQLNonNull(GraphQLString) }
  }
});

const MusicaUpdateInput = new GraphQLInputObjectType({
  name: 'MusicaUpdateInput',
  fields: {
    nome: { type: GraphQLString },
    artista: { type: GraphQLString }
  }
});

const PlaylistInput = new GraphQLInputObjectType({
  name: 'PlaylistInput',
  fields: {
    nome: { type: new GraphQLNonNull(GraphQLString) },
    usuarioId: { type: new GraphQLNonNull(GraphQLString) }
  }
});

const PlaylistUpdateInput = new GraphQLInputObjectType({
  name: 'PlaylistUpdateInput',
  fields: {
    nome: { type: GraphQLString },
    usuarioId: { type: GraphQLString }
  }
});

// Root Query
const RootQuery = new GraphQLObjectType({
  name: 'RootQueryType',
  fields: {
    // Usuários
    usuario: {
      type: UsuarioType,
      args: { id: { type: GraphQLString } },
      resolve(parent, args) {
        return repositorio.obterUsuario(args.id);
      }
    },
    usuarios: {
      type: new GraphQLList(UsuarioType),
      resolve() {
        return repositorio.listarUsuarios();
      }
    },
    // Músicas
    musica: {
      type: MusicaType,
      args: { id: { type: GraphQLString } },
      resolve(parent, args) {
        return repositorio.obterMusica(args.id);
      }
    },
    musicas: {
      type: new GraphQLList(MusicaType),
      resolve() {
        return repositorio.listarMusicas();
      }
    },
    // Playlists
    playlist: {
      type: PlaylistType,
      args: { id: { type: GraphQLString } },
      resolve(parent, args) {
        return repositorio.obterPlaylist(args.id);
      }
    },
    playlists: {
      type: new GraphQLList(PlaylistType),
      resolve() {
        return repositorio.listarPlaylists();
      }
    },
    playlistsPorUsuario: {
      type: new GraphQLList(PlaylistType),
      args: { usuarioId: { type: GraphQLString } },
      resolve(parent, args) {
        return repositorio.listarPlaylistsPorUsuario(args.usuarioId);
      }
    },
    musicasPorPlaylist: {
      type: new GraphQLList(MusicaType),
      args: { playlistId: { type: GraphQLString } },
      resolve(parent, args) {
        return repositorio.listarMusicasPorPlaylist(args.playlistId);
      }
    },
    playlistsPorMusica: {
      type: new GraphQLList(PlaylistType),
      args: { musicaId: { type: GraphQLString } },
      resolve(parent, args) {
        return repositorio.listarPlaylistsPorMusica(args.musicaId);
      }
    }
  }
});

// Root Mutation
const RootMutation = new GraphQLObjectType({
  name: 'RootMutationType',
  fields: {
    // Usuários
    criarUsuario: {
      type: UsuarioType,
      args: {
        input: { type: UsuarioInput }
      },
      resolve(parent, args) {
        return repositorio.criarUsuario({
          id: gerarId(),
          nome: args.input.nome,
          idade: args.input.idade
        });
      }
    },
    atualizarUsuario: {
      type: UsuarioType,
      args: {
        id: { type: GraphQLString },
        input: { type: UsuarioUpdateInput }
      },
      resolve(parent, args) {
        return repositorio.atualizarUsuario(args.id, args.input);
      }
    },
    removerUsuario: {
      type: GraphQLString,
      args: {
        id: { type: GraphQLString }
      },
      resolve(parent, args) {
        const removido = repositorio.removerUsuario(args.id);
        return removido ? 'Usuário removido com sucesso' : 'Usuário não encontrado';
      }
    },
    // Músicas
    criarMusica: {
      type: MusicaType,
      args: {
        input: { type: MusicaInput }
      },
      resolve(parent, args) {
        return repositorio.criarMusica({
          id: gerarId(),
          nome: args.input.nome,
          artista: args.input.artista
        });
      }
    },
    atualizarMusica: {
      type: MusicaType,
      args: {
        id: { type: GraphQLString },
        input: { type: MusicaUpdateInput }
      },
      resolve(parent, args) {
        return repositorio.atualizarMusica(args.id, args.input);
      }
    },
    removerMusica: {
      type: GraphQLString,
      args: {
        id: { type: GraphQLString }
      },
      resolve(parent, args) {
        const removida = repositorio.removerMusica(args.id);
        return removida ? 'Música removida com sucesso' : 'Música não encontrada';
      }
    },
    // Playlists
    criarPlaylist: {
      type: PlaylistType,
      args: {
        input: { type: PlaylistInput }
      },
      resolve(parent, args) {
        return repositorio.criarPlaylist({
          id: gerarId(),
          nome: args.input.nome,
          usuarioId: args.input.usuarioId,
          musicasIds: []
        });
      }
    },
    atualizarPlaylist: {
      type: PlaylistType,
      args: {
        id: { type: GraphQLString },
        input: { type: PlaylistUpdateInput }
      },
      resolve(parent, args) {
        return repositorio.atualizarPlaylist(args.id, args.input);
      }
    },
    adicionarMusicaAPlaylist: {
      type: PlaylistType,
      args: {
        playlistId: { type: GraphQLString },
        musicaId: { type: GraphQLString }
      },
      resolve(parent, args) {
        return repositorio.adicionarMusicaAPlaylist(args.playlistId, args.musicaId);
      }
    },
    removerMusicaDePlaylist: {
      type: PlaylistType,
      args: {
        playlistId: { type: GraphQLString },
        musicaId: { type: GraphQLString }
      },
      resolve(parent, args) {
        return repositorio.removerMusicaDePlaylist(args.playlistId, args.musicaId);
      }
    },
    removerPlaylist: {
      type: GraphQLString,
      args: {
        id: { type: GraphQLString }
      },
      resolve(parent, args) {
        const removida = repositorio.removerPlaylist(args.id);
        return removida ? 'Playlist removida com sucesso' : 'Playlist não encontrada';
      }
    }
  }
});

export const schema = new GraphQLSchema({
  query: RootQuery,
  mutation: RootMutation
});

