import { useEffect, useMemo, useState } from "react";
import { createPost, getPosts } from "../services.js";
import MoleculeFormField from "../molecules/MoleculeFormField.jsx";
import PostGrid from "../organisms/PostGrid.jsx";
import AtomButton from "../atoms/AtomButton.jsx";
import AtomLabel from "../atoms/AtomLabel.jsx";

const EMPTY_FORM = { title: "", body: "" };

function PostsPage() {
  const [posts, setPosts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [formValues, setFormValues] = useState(EMPTY_FORM);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submitMessage, setSubmitMessage] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadPosts() {
      try {
        const loadedPosts = await getPosts(controller.signal);
        setPosts(loadedPosts);
      } catch (error) {
        if (controller.signal.aborted) {
          return;
        }

        setErrorMessage(
          error instanceof Error
            ? error.message
            : "Post gagal dimuat. Silakan coba lagi.",
        );
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    }

    loadPosts();

    return () => controller.abort();
  }, []);

  const filteredPosts = useMemo(() => {
    const query = searchTerm.trim().toLocaleLowerCase();

    if (!query) {
      return posts;
    }

    return posts.filter(
      ({ title, body }) =>
        title.toLocaleLowerCase().includes(query) ||
        body.toLocaleLowerCase().includes(query),
    );
  }, [posts, searchTerm]);

  async function handleSubmit(event) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    setSubmitMessage("");

    try {
      await createPost(formValues);
      setSubmitMessage(
        "Post berhasil dikirim. JSONPlaceholder hanya menyimulasikan penyimpanan; data tidak permanen.",
      );
      setFormValues(EMPTY_FORM);
    } catch (error) {
      setSubmitError(
        error instanceof Error ? error.message : "Post gagal dikirim. Silakan coba lagi.",
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="px-4 py-8 sm:px-6">
      <section
        aria-labelledby="posts-heading"
        className="mx-auto max-w-6xl"
      >
        <h1
          className="mb-6 text-center text-2xl font-bold text-primary"
          id="posts-heading"
        >
          Daftar Post
        </h1>
        <div className="mb-6 max-w-md">
          <MoleculeFormField
            id="post-search"
            label="Cari post"
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Cari berdasarkan judul atau isi"
            value={searchTerm}
          />
        </div>

        <form
          className="mb-8 max-w-2xl rounded-lg border border-gray-05 bg-white p-5 shadow-sm"
          onSubmit={handleSubmit}
        >
          <h2 className="mb-4 text-lg font-semibold text-defaultBlack">Kirim post baru</h2>
          <div className="space-y-4">
            <MoleculeFormField
              id="new-post-title"
              label="Judul"
              name="title"
              onChange={(event) =>
                setFormValues((values) => ({ ...values, title: event.target.value }))
              }
              placeholder="Masukkan judul post"
              required
              value={formValues.title}
            />
            <div>
              <AtomLabel htmlFor="new-post-body">Isi post</AtomLabel>
              <textarea
                className="w-full rounded-md border border-gray-02 bg-white px-3 py-2 text-sm text-defaultBlack outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                id="new-post-body"
                name="body"
                onChange={(event) =>
                  setFormValues((values) => ({ ...values, body: event.target.value }))
                }
                required
                rows={4}
                value={formValues.body}
              />
            </div>
            <AtomButton disabled={isSubmitting} type="submit">
              {isSubmitting ? "Mengirim..." : "Kirim post"}
            </AtomButton>
          </div>
          {submitMessage && (
            <p className="mt-3 text-sm text-primary" role="status">
              {submitMessage}
            </p>
          )}
          {submitError && (
            <p className="mt-3 text-sm text-special-red" role="alert">
              {submitError}
            </p>
          )}
        </form>

        {isLoading && (
          <p className="text-center text-sm text-secondary" role="status">
            Memuat post...
          </p>
        )}
        {errorMessage && (
          <p className="text-center text-sm text-special-red" role="alert">
            {errorMessage}
          </p>
        )}
        {!isLoading && !errorMessage && (
          <>
            <p className="mb-4 text-sm text-secondary" role="status">
              Endpoint aktif: GET JSONPlaceholder /posts ({posts.length} post)
            </p>
            <div aria-busy={isLoading}>
              <PostGrid posts={filteredPosts} />
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export default PostsPage;
