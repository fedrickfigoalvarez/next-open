import { NotebookPen } from "lucide-react";

const Home = () => {
  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col gap-6 p-8">
      <h1 className="text-3xl font-bold text-heading">Testing</h1>
      <p className="text-body">
        Contoh kecil untuk memastikan token warna, radius, dan font sudah
        terpakai.
      </p>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          className="rounded-control bg-primary px-4 py-2 font-medium text-white transition-colors hover:bg-primary-hover"
        >
          Tombol utama
        </button>
        <button
          type="button"
          className="rounded-control bg-danger px-4 py-2 font-medium text-white transition-colors hover:bg-danger-hover"
        >
          Tombol hapus
        </button>
        <span className="inline-flex items-center gap-2 rounded-pill bg-accent-light px-3 py-1 text-sm text-accent-hover">
          <NotebookPen size={16} />
          Ikon
        </span>
      </div>
    </div>
  );
};

export default Home;
