import usePosts from "../hooks/usePosts";
import PostsTable from "../Components/Posts/PostsTable";

export default function PostsPage() {
  const {
    posts,
    updatePostInState,
    createPostInState,
    deletePostInState,
    error,
    isLoading,
  } = usePosts();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-gray-600">Loading posts...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center py-20">
        <p className="text-red-600">Error: {error}</p>
      </div>
    );
  }

  return (
    <PostsTable
      postsData={posts}
      onPostUpdate={updatePostInState}
      onPostCreate={createPostInState}
      onPostDelete={deletePostInState}
      error={error}
      allowEditDelete={false}
    />
  );
}

