import Header from "@/component/Header";
import ContractSelector from "@/component/ContractSelector";
import Main from "@/component/main/Main";

export default function Home() {

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <Header />
        <ContractSelector />
        <Main/>
      </div>
    </div>
  );
}
