import { proxy } from '../../server/proxy';

export const onRequestGet: PagesFunction = ({request}) => proxy(new URL(request.url));
