import { PostData, PostAuthor } from './type';
import INITIAL_MOCK_POSTS_RAW from './posts.json';
import MOCK_USERS_RAW from '../../group/_lib/users.json';

export const INITIAL_MOCK_POSTS = INITIAL_MOCK_POSTS_RAW as PostData[];
export const MOCK_USERS = MOCK_USERS_RAW as PostAuthor[];
