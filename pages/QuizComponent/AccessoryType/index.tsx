import { useFormikContext } from "formik";
import "../../../app/globals.css";
import { quizText } from "../../../TotalStrings";
import { TranslationContext } from "../../../components/TranslationProvider/TranslationProvider";
import { useContext } from "react";
import { capitalizeWords } from "../StepperAccessoryFilters";
import Image from "next/image";
import '../../style.css';
import { handleTranslation } from "../../../utils";


type TAccessoryTypeProps = {
  accessoryType: any;
  submitStep: any;
  stepNumber: any;
};

const AccessoryType = ({
  accessoryType,
  submitStep,
  stepNumber,
}: TAccessoryTypeProps) => {
  const formik = useFormikContext(); // Access the Formik context

  const { translations, selectedLanguage } = useContext(TranslationContext);

  const handleRadioButtonChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
    fieldName: any,
    question: any,
  ) => {
    formik.resetForm();
    await formik.setFieldValue("accessoryType", e.target.value);

    

    // Call submitStep to move to the next step
    submitStep(stepNumber, question);
  };

  const getTranslation = (stringToTranslate: any) => {
    let translated: any = translations?.filter(
      (translation: any) => translation.labelText === stringToTranslate
    );
    if (translated.length > 0) {
      return translated?.[`0`]?.value;
    } else {
      return stringToTranslate;
    }
  };

  return (
    <div className="w-full mt-15 accessory-type">
      <div className="pb-10 pb-lg-15 stepper-qst-title">
        <h2
          className="flex items-center text-center justify-center text-dark mt-5"
        >
          {getTranslation(quizText.AccessoryQuestion)}
        </h2>
      </div>

      <div className="flex justify-center accessory-type-wrap">
        {accessoryType?.map((accessory: any, index: number) => {
         
          const subcategoryName = capitalizeWords(
            accessory?.subcategory?.subcategoryName
          );
          return (
            <div key={index} className="col-span-1 accessory-space" style={{maxWidth:"300px",width:"100%"}}>
              <input
                type="radio"
                className="absolute"
                style={{ pointerEvents: "none", clip: "rect(0,0,0,0)" }}
                name="accessoryType"
                value={accessory?.subcategory?.subcategoryName}
                id={`kt_${accessory?.subcategory?.subcategoryName.replace(
                  " ",
                  "_"
                )}_${accessory?.questions?.attributeName}`}
                onChange={(event: any) =>
                  handleRadioButtonChange(
                    event,
                    accessory?.questions?.attributeName,
                    accessory?.questions,
                  )
                }
              />
              <label
                className="border-[3px] bg-white border-gray-300 hover:border-[#00B5E2] p-7 flex flex-col items-center mb-5"
                style={{ cursor: "pointer", transition: "all .3s ease" }}
                htmlFor={`kt_${accessory?.subcategory?.subcategoryName.replace(
                  " ",
                  "_"
                )}_${accessory?.questions?.attributeName}`}
              >
                <span className="flex justify-center flex-col w-full">
                  <span
                    style={{
                      height: "100px",
                      width: "100px",
                      margin: "0 auto",
                      display: "inline-block",
                    }}
                  >
                    <Image
                      src={
                        accessory?.subcategory?.subcategoryImageURL ? 
                        process.env.NEXT_APP_API_URL_FOR_IMAGE +
                        accessory?.subcategory?.subcategoryImageURL : "/assests/images/targus-logo.jpg"
                      }
                      width={500}  // Required attribute, can be any value
                      height={500} // Required attribute, can be any value
                      alt={accessory?.subcategory?.subcategoryName}
                    />
                  </span>
                  <span className="text-dark font-bold text-lg mt-5 text-center">
                  {handleTranslation("subcategoryName", accessory.subcategory, selectedLanguage)}
                    {/* {subcategoryName} */}
                  </span>
                </span>
              </label>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AccessoryType;
