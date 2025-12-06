import { useFormikContext } from "formik";
import React from "react";
import { useContext } from "react";
import { TranslationContext } from "../../../components/TranslationProvider/TranslationProvider";
import Image from "next/image";
import "../../style.css";
import { handleQuizTranslation } from "../../../utils";

type TQuestionsComponentProps = {
  questions: any;
  submitStep: any;
  stepNumber: any;
};

const QuestionsComponent = ({
  questions,
  submitStep,
  stepNumber,
}: TQuestionsComponentProps) => {
  const { translations, selectedLanguage } = useContext(TranslationContext);
  const formik = useFormikContext(); // Access the Formik context
  const handleRadioButtonChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: any
  ) => {
    await formik.setFieldValue(fieldName, e.target.value);

    // Call submitStep to move to the next step
    submitStep(stepNumber);
  };

  return (
    <>
      <div data-kt-stepper-element="content" className="accessory-type">
        <div className="w-full mt-15">
          <div className="pb-10 pb-lg-15 stepper-qst-title">
            <h2
              className="font-bold text-dark text-center flex justify-center mt-5"
              style={{ fontSize: "27px" }}
            >
              {handleQuizTranslation(
                "title",
                questions?.translations,
                selectedLanguage,
                questions?.title
              )}
            </h2>
          </div>

          <div className="flex justify-center accessory-type-wrap">
            {questions?.options?.map((option: any, index: number) => (
              <div className="mb-4 accessory-space" key={option?.value} style={{maxWidth:"300px",width:"100%"}}>
                <input
                  type="radio"
                  className="hidden peer"
                  name={questions?.attributeName}
                  value={option?.value}
                  id={`kt_${option?.value.replace(" ", "_")}_${
                    questions.attributeName
                  }`}
                  onChange={(event: any) =>
                    handleRadioButtonChange(event, questions?.attributeName)
                  }
                />
                <label
                  className="border-[3px] bg-white border-gray-300 hover:border-[#00B5E2] w-full p-4 block cursor-pointer"
                  style={{ transition: "all .3s ease" }}
                  htmlFor={`kt_${option?.value.replace(" ", "_")}_${
                    questions?.attributeName
                  }`}
                >
                  <div className="flex flex-col items-center w-full">
                    <div
                      style={{ width: "120px", height: "120px" }}
                      className="mx-auto mb-5"
                    >
                      <Image
                         src={
                          option.image
                            ? process.env.NEXT_APP_API_URL_FOR_IMAGE + option.image
                            : "/assests/images/targus-logo.jpg"
                        }
                        width={500}  // Required attribute, can be any value
                        height={500} // Required attribute, can be any value
                        alt={option?.value}
                        className="w-full"
                        style={{height:"100%", width:"100%", objectFit:"contain"}}
                      />
                    </div>
                    <span className="text-dark font-bold text-xl">
                      {handleQuizTranslation(
                        "value",
                        option?.translations,
                        selectedLanguage,
                        option?.value
                      )}
                    </span>
                  </div>
                </label>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export default QuestionsComponent;
