import CourseBluePrintSection from "./components/courseBluePrintSection/CourseBluePrintSection";
import Footer from "./components/footer/Footer";
import HomePageFormSection from "./components/homePageFormSection/HomePageFormSection";
import RelatedCourses from "./components/relatedCourses/RelatedCourses";

const App = () => {
  return (
    <div>
      <HomePageFormSection />
      <CourseBluePrintSection />
      <RelatedCourses />
      <Footer />
    </div>
  );
};

export default App;
