import { FormikProvider, useFormik } from "formik";
import React, { useEffect, useState, useContext } from "react";
import "./ContactUs.css";
import "../../app/globals.css";
import Link from "next/link";
import { toast } from "react-toastify";
import axios from "axios";
import validationSchema from "../../schema/ContactUsSchema";
import "../../app/globals.css";
import ContactUsForm from "./ContactUsForm";
import Select from "../../components/Select";
import { TOptionType } from "../../components/Select/SelectType";
import { useRouter } from "next/router";
import { sendContactusInfo } from "../../apis/contactus/contactus";
import { TranslationContext } from "../../components/TranslationProvider/TranslationProvider";
import { getTranslation } from "../../utils";
import { quizText } from "../../TotalStrings";
import BackToHomePage from "../../components/BackToHome";

const initialValues = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  suburp: "",
  postCode: "",
  country: "in",
  state: "rj",
  message: "",
  securityCode: "",
  newsletter: false,
  region: "",
};

function generateRandomString(length: number) {
  const charset =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let result = "";
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charset.length);
    result += charset.charAt(randomIndex);
  }
  return result;
}

const validateCaptcha = (userInput: any, captchaValue: any) => {
  return userInput === captchaValue;
};

function capitlizeCase(inputString: any) {
  return inputString
    .toLowerCase()
    .split(" ")
    .map((word: any) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

const ContactUs = () => {
  const [loading, setLoading] = useState(false);
  const [captcha, setCaptcha] = useState("abc23X");
  const [countries, setCountries] = useState<TOptionType<string>[]>([]);
  const [states, setStates] = useState<TOptionType<string>[]>([]);
  const router = useRouter();
  const { regionName, regionUrl, message } = router.query;
  const { translations } = useContext(TranslationContext);

  const { regionList } = useContext(TranslationContext);
  const { _id: regionId }: any = regionList;
  const { regionName: regionAct }: any = regionList;
  const { contactUsNumber: contactUsNumber, contactUsNumberNZ }: any = regionList;
  console.log(contactUsNumberNZ, "contactUsNumber");
  

  const [selectedCountry, setSelectedCountry] = useState<TOptionType<string>>({
    value: "in",
    label: "India",
  });
  const [selectedState, setSelectedState] = useState<TOptionType<string>>({
    value: "gj",
    label: "Gujarat",
  });

  const handleReload = () => {
    const newCaptcha = generateRandomString(6);
    setCaptcha(newCaptcha);
  };

  useEffect(() => {
    handleReload();
  }, []);

  useEffect(() => {
    const fetchCountries = async () => {
      try {
        const response = await axios.get(
          `https://countriesnow.space/api/v0.1/countries`
        );
        const countryOptions = response.data.data.map((country: any) => ({
          value: country.iso2.toLowerCase(),
          label: country.country,
        }));
        setCountries(countryOptions);
      } catch (error) {
        console.error("Error fetching countries:", error);
      }
    };

    fetchCountries();
  }, []);

  useEffect(() => {
    const fetchStates = async (countryName: string) => {
      try {
        const response = await axios.post(
          `https://countriesnow.space/api/v0.1/countries/states`,
          { country: countryName }
        );
        const stateOptions = response.data.data.states.map((state: any) => ({
          value: state.state_code.toLowerCase(),
          label: state.name,
        }));
        setStates(stateOptions);
      } catch (error) {
        console.error("Error fetching states:", error);
      }
    };

    if (selectedCountry) {
      fetchStates(selectedCountry.label);
    }
  }, [selectedCountry]);

  const formik = useFormik({
    initialValues,
    onSubmit: async (values, { setSubmitting }) => {
      let payload = { ...formik.values } as any;

      delete payload.securityCode;
      payload.region = regionId;
      let user_captcha_value = formik.values.securityCode;
      setLoading(true);
      const fn = async () => {
        setSubmitting(true);
        try {
          if (validateCaptcha(user_captcha_value, captcha)) {
          } else {
            formik.setFieldError("securityCode", "Captcha does not match");
            return;
          }
          const res = sendContactusInfo(payload);
          toast.success("Your query has been submitted successfully");
          formik.resetForm();
        } catch (error) {
          toast.error("Network error");
        } finally {
          setSubmitting(false);
          setLoading(false);
        }
      };
      fn();
    },
    validationSchema: validationSchema,
  });

  useEffect(() => {
    if (message) {
      const decodedMessage = decodeURIComponent(message as string);
      formik.setFieldValue("message", `${decodedMessage}\n`);
      setTimeout(() => {
        const textarea = document.getElementById(
          "message"
        ) as HTMLTextAreaElement;
        if (textarea) {
          textarea.setSelectionRange(
            decodedMessage.length + 1,
            decodedMessage.length + 1
          );
          textarea.focus();
        }
      }, 0);
    }
  }, [message]);

  return (
    <>
      <div className="contactUs-page">
        <p className="text-center mb-10">
          <span className="text-blue-700 block mb-5">Call Us Now</span>
          {regionAct === "Australia & New Zealand" ? (
            <>
              <a href={`tel:${contactUsNumber}`} className="block text-blue-700">
                Australia  : {contactUsNumber}
              </a>
              <a href="tel:0800633222" className="block text-blue-700 mt-2">
                New Zealand: {contactUsNumberNZ}
              </a>
            </>
          ) : (
            <a href={`tel:${contactUsNumber}`} className="block text-blue-700">
              {regionAct} : {contactUsNumber}
            </a>
          )}
        </p>
        <h2 className="text-center mb-10">
          {getTranslation(quizText.contactUsHeading, translations)}
        </h2>
        <div className="contactus-section">
          <FormikProvider value={formik}>
            <div className="contactus-form">
              <div className="mb-3">
                <label className="form-label" htmlFor="name">
                  {getTranslation(quizText.fullName, translations)}:
                </label>
                <input
                  type="text"
                  className="form-input"
                  {...formik.getFieldProps("fullName")}
                />
                {formik.touched.fullName && formik.errors.fullName ? (
                  <div className="alert">{formik.errors.fullName}</div>
                ) : null}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="email">
                  {getTranslation(quizText.email, translations)}:
                </label>
                <input
                  type="email"
                  className="form-input"
                  {...formik.getFieldProps("email")}
                />
                {formik.touched.email && formik.errors.email ? (
                  <div className="alert">{formik.errors.email}</div>
                ) : null}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="phone">
                  {getTranslation(quizText.phone, translations)}:
                </label>
                <input
                  type="text"
                  className="form-input"
                  {...formik.getFieldProps("phone")}
                />
                {formik.touched.phone && formik.errors.phone ? (
                  <div className="alert">{formik.errors.phone}</div>
                ) : null}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="address">
                  {getTranslation(quizText.address, translations)}:
                </label>
                <input
                  type="text"
                  className="form-input"
                  {...formik.getFieldProps("address")}
                />
                {formik.touched.address && formik.errors.address ? (
                  <div className="alert">{formik.errors.address}</div>
                ) : null}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="suburp">
                  {getTranslation(quizText.suburp, translations)}:
                </label>
                <input
                  type="text"
                  className="form-input"
                  {...formik.getFieldProps("suburp")}
                />
                {formik.touched.suburp && formik.errors.suburp ? (
                  <div className="alert">{formik.errors.suburp}</div>
                ) : null}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="postCode">
                  {getTranslation(quizText.postCode, translations)}:
                </label>
                <input
                  type="text"
                  className="form-input"
                  {...formik.getFieldProps("postCode")}
                />
                {formik.touched.postCode && formik.errors.postCode ? (
                  <div className="alert">{formik.errors.postCode}</div>
                ) : null}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="postCode">
                  {getTranslation(quizText.selectCountry, translations)}:
                </label>

                <Select
                  label={"select"}
                  value={selectedCountry}
                  name="country"
                  onChange={(v: any) => {
                    setSelectedCountry(v);
                    formik.setFieldValue("country", v.value);
                  }}
                  options={countries}
                />

                {formik.touched.country && formik.errors.country ? (
                  <div className="alert">{formik.errors.country}</div>
                ) : null}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="state">
                  {getTranslation(quizText.selectState, translations)}:
                </label>

                <Select
                  label={"select"}
                  value={selectedState}
                  name="state"
                  onChange={(v: any) => {
                    setSelectedState(v);
                    formik.setFieldValue("state", v.value);
                  }}
                  options={states}
                />

                {formik.touched.state && formik.errors.state ? (
                  <div className="alert">{formik.errors.state}</div>
                ) : null}
              </div>
              <div className="mb-3">
                <label className="form-label" htmlFor="message">
                  {getTranslation(quizText.message, translations)}:
                </label>
                <textarea
                  rows={3}
                  autoComplete="off"
                  {...formik.getFieldProps("message")}
                  className="form-input"
                />
                {formik.touched.message && formik.errors.message ? (
                  <div className="alert">{formik.errors.message}</div>
                ) : null}
              </div>
              <div className="mb-3 relative">
                <label className="form-label" htmlFor="securityCode">
                  {getTranslation(quizText.securityCode, translations)}:
                </label>
                <div className="captcha-reload">
                  <div className="canv">{captcha ? captcha : ""}</div>
                  <div className="reload_href" onClick={handleReload}>
                    <img src="assets/images/refresh.png" alt="" />
                  </div>
                </div>

                <input
                  type="text"
                  className="form-input security-input"
                  {...formik.getFieldProps("securityCode")}
                />
                {formik.touched.securityCode && formik.errors.securityCode ? (
                  <div className="alert">{formik.errors.securityCode}</div>
                ) : null}
              </div>
              <div className="flex items-center">
                <label htmlFor="newsletter" className="flex items-center">
                  <input
                    type="checkbox"
                    id="newsletter"
                    {...formik.getFieldProps("newsletter")}
                    className="form-checkbox"
                  />
                  <span className="newsletter-text">
                    {getTranslation(quizText.newsletterText, translations)}
                    <span>{regionAct ? capitlizeCase(regionAct) : "US"}</span>
                  </span>
                </label>
              </div>
            </div>
          </FormikProvider>
          <div className="flex justify-center">
            <button
              onClick={() => formik.handleSubmit()}
              className="secondary-bg-btn mt-10"
            >
              {getTranslation(quizText.submit, translations)}
            </button>
          </div>
          <div className="pt-10 flex justify-center  warranty-section">
            <div className="flex items-center">
              <Link href="#">
                <span className="warranty-img">
                  <img
                    src="https://aus.power.targus.com/images/warranty.png"
                    alt="warranty img"
                  />
                </span>
              </Link>
              <div
                className="para-content"
                style={{ position: "relative", top: "-5px", marginLeft: "5px" }}
              >
                <Link
                  className="mt-10 me-2 learn-more"
                  href={`${
                    regionUrl ? regionUrl : "https://us.targus.com"
                  }/pages/warranty`}
                   target="_blank"
                >
                  {getTranslation(quizText.learnMore, translations)}
                </Link>
                {getTranslation(quizText.warrantyInfo, translations)}
              </div>
            </div>
          </div>
        </div>
        <div className="container">
          <div
            style={{ position: "absolute", bottom: "0" }}
            className="homePageAlignment"
          >
            <BackToHomePage />
          </div>
        </div>
      </div>
    </>
  );
};

export default ContactUs;
