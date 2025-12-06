
"use-client";

import { useContext, useEffect, useState, useRef } from "react";
import AccessoryType from "./AccessoryType";
import CompatibleProducts from "./CompatibleProducts";
import { Formik, useFormik } from "formik";
import QuestionsComponent from "./QuestionsComponent";
import { Step, Stepper } from "react-form-stepper";
import "./CustomStepper.css";
import { getTranslation } from "../../utils";
import { quizText } from "../../TotalStrings";
import QuizSkeleton from "../../components/QuizSkeleton";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
import NoDataFound from "../../components/NoDataFound";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/router";

type TCustomStepperProps = {
  initialAccessoryType: any;
};

const initialValues = {
  accessoryType: "",
};

export default function CustomStepper({
  initialAccessoryType,
}: TCustomStepperProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [stepContent, setStepContent] = useState<any>([]);
  const [isLoading, setIsLoading] = useState(true);
  const loadingTimeoutRef = useRef<any>(null);
  const updateCountRef = useRef(0);

  const { translations, regionList } = useContext(TranslationContext);
  const { _id: region }: any = regionList;
  const router = useRouter();

  const handleSteps = (temp10: any) => {
    setCurrentStep(temp10 + 1);
  };

  const urlToOpen = `/quizProducts`;

  useEffect(() => {
    // Clear any existing timeout
    if (loadingTimeoutRef.current) {
      clearTimeout(loadingTimeoutRef.current);
    }

    const loadData = async () => {
      try {
        setIsLoading(true);
        updateCountRef.current += 1;

        const tempStepContent = [
          <AccessoryType
            accessoryType={initialAccessoryType}
            submitStep={(index: any, questionList: any) =>
              submitStep(index, questionList)
            }
            stepNumber={0}
          />,
          <CompatibleProducts />,
        ];

        if (tempStepContent.length === 2) {
          tempStepContent.push(<div key={3} />);
          tempStepContent.push(<div key={4} />);
        }

        setStepContent(tempStepContent);

        // Set a minimum loading time of 2 seconds
        loadingTimeoutRef.current = setTimeout(() => {
          setIsLoading(false);
        }, 1000);

      } catch (error) {
        console.error('Error loading data:', error);
        if (updateCountRef.current > 1) {  // Only show error if not first update
          setIsLoading(false);
        }
      }
    };

    loadData();

    // Cleanup
    return () => {
      if (loadingTimeoutRef.current) {
        clearTimeout(loadingTimeoutRef.current);
      }
    };
  }, [initialAccessoryType]);

  const formik = useFormik({
    initialValues,
    onSubmit: () => { },
  });

  const submitStep = (temp9: any, questionList?: any) => {
    if (temp9 === 0) {
      let temp = [
        <AccessoryType
          accessoryType={initialAccessoryType}
          submitStep={(index: any, questionList: any) =>
            submitStep(index, questionList)
          }
          stepNumber={0}
        />,
        <CompatibleProducts />,
      ];
      let temp2 = questionList?.map((question: any, index: any) => {
        return (
          <QuestionsComponent
            key={index}
            submitStep={submitStep}
            questions={question}
            stepNumber={index + 1}
          />
        );
      });
      temp.splice(1, 0, ...temp2);
      setStepContent(temp);

      handleSteps(temp9);
    } else {
      handleSteps(temp9);
    }
  };

  const handlePrevious = () => {
    setCurrentStep(currentStep - 1);
  };

  const jumpStep = (index: number) => {
    setCurrentStep(index);
  };

  // Always show loading initially and during data updates
  if (isLoading || updateCountRef.current <= 1) {
    return (
      <div className="container justify-center text-center flex">
        <QuizSkeleton numberOfInput={2} />
      </div>
    );
  }



  


  return (
    <Formik initialValues={initialValues} onSubmit={() => { }}>
      <div className="container">
        <div className="quiz-stepper">
          <div className="flex items-center justify-center mobile-sticky quiz-steps">
            <div className="no-mobile-backbtn">
              {/* Back button code removed for brevity */}
            </div>

            <div className="stepper-top">
              <Stepper activeStep={currentStep}>
                {stepContent.map((step: any, index: number) => (
                  <Step key={index} onClick={() => jumpStep(index)}>
                    <div className="step-name">
                      {getTranslation(quizText.step, translations)}{" "}
                      {index + 1}
                    </div>
                    <div className="step-number">{index + 1}</div>
                  </Step>
                ))}
              </Stepper>
            </div>
          </div>

       
          {
               // Only show NoDataFound after loading and if data is actually empty
            (!Array.isArray(initialAccessoryType) || initialAccessoryType.length === 0) ?

              <div className="container justify-center text-center flex">
                <NoDataFound />
              </div>

              :
              <div>{stepContent[currentStep]}</div>
          }


        </div>

        {currentStep < stepContent.length - 1 && (
          <div
            className="flex next-question container cursor-pointer"
            onClick={() => {
              if (currentStep === 0) {
                const urlWithParams = `${urlToOpen}?page=1&regionId=${region}&limit=10&subcategory=`;
                router.push(urlWithParams);
              } else {
                setCurrentStep(currentStep + 1);
              }
            }}
          >
            <h6 className="flex items-center">
              {getTranslation(quizText?.dontKnowAnswer, translations)}
              <span className="bg-white ms-2">
                <Image
                  alt="icon"
                  src={"/assests/images/right-arrow.jpg"}
                  width={15}
                  height={15}
                />
              </span>
            </h6>
          </div>
        )}
      </div>
    </Formik>
  );
}