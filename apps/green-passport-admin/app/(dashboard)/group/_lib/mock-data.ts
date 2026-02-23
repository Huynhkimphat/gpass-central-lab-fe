import { GroupData, GroupAccount } from './type';
import usersData from './users.json';
import groupsData from './groups.json';

export const MOCK_USERS: GroupAccount[] = usersData as GroupAccount[];
export const INITIAL_MOCK_GROUPS: GroupData[] = groupsData as GroupData[];
