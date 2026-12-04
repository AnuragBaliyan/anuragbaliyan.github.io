import React from "react";
import data from "@content/portfolio.json";
import { AnimationProvider } from "./context/AnimationContext";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import CaseStudyPage from "./pages/CaseStudyPage";
import NotFoundPage from "./pages/NotFoundPage";

export default function App({ pageKey }) {
  const studies = data.caseStudies;
  const studyIndex = studies.findIndex((cs) => cs.slug === pageKey);
  const isCaseStudy = studyIndex !== -1;

  return (
    <AnimationProvider>
      <Layout data={data} activeNav={isCaseStudy ? "work" : pageKey === "home" ? "home" : "none"}>
        {pageKey === "home" && <HomePage data={data} />}
        {isCaseStudy && (
          <CaseStudyPage
            caseStudy={studies[studyIndex]}
            prevStudy={studyIndex > 0 ? studies[studyIndex - 1] : null}
            nextStudy={studyIndex + 1 < studies.length ? studies[studyIndex + 1] : null}
          />
        )}
        {pageKey !== "home" && !isCaseStudy && <NotFoundPage />}
      </Layout>
    </AnimationProvider>
  );
}
