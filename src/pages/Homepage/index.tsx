import Header from "@/includes/header";
import FirstDiv from "./FirstDiv";
import SecondDiv from "./SecondDiv";
import ThirdDiv from "./ThirdDiv";
import Footer from "@/includes/footer";

const Homepage = () => {
  return (
    <div className="min-h-screen w-full">
      <Header />

      <main className="w-full">
        <FirstDiv />
        <SecondDiv />
        <ThirdDiv />
      </main>

      <Footer />
    </div>
  );
};

export default Homepage;
