import { createBrowserRouter } from 'react-router-dom';

import { EditPost } from './Components/EditPost/EditPost';
import { NewPost } from './Components/NewPost/NewPost';
import { PostList } from './Components/PostList/PostList';
import { PostView } from './Components/PostView/PostView';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <PostList/>,
    },
    {
        path: '/posts/:id/edit',
        element: <EditPost/>,
    },
    {
        path: '/posts/new',
        element: <NewPost/>,
    },
    {
        path: '/posts/:id', 
        element: <PostView/>,
    },
], {
    basename: import.meta.env.BASE_URL,
}
)



