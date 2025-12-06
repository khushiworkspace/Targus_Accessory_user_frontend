import React, { useEffect, useState } from "react";
import "../../app/globals.css";
import Select from "../../components/Select";
import { TOptionType } from "../../components/Select/SelectType";
import { useRouter } from "next/router";
import { FormikProvider } from "formik";

// type TContactUsFormProps = {
//   values: any;
//   isSubmitting: boolean;
//   handleChange: Function;
//   getFieldProps: Function;
//   touched: any;
//   errors: any;
//   setFieldValue: Function;
//   captcha: any;
//   handleReload: () => void;
//   generateRandomString: Function;
//   formik: any;
// };

// const countryOption: TOptionType<string>[] = [
//   { value: "in", label: "India" },
//   { value: "us", label: "United States" },
//   { value: "uk", label: "United Kindom" },
// ];
// const stateOption: TOptionType<string>[] = [
//   { value: "rj", label: "Rajasthan" },
//   { value: "gj", label: "Gujarat" },
// ];

// function capitlizeCase(inputString: any) {
//   return inputString
//     .toLowerCase()
//     .split(" ")
//     .map((word: any) => word.charAt(0).toUpperCase() + word.slice(1))
//     .join(" ");
// }

const ContactUsForm = () => {
  // const [option, setOption] = useState<TOptionType<string>>({
  //   value: "in",
  //   label: "india",
  // });
  // const [myState, setMyStateOption] = useState<TOptionType<string>>({
  //   value: "gj",
  //   label: "Gujarat",
  // });

  // const router = useRouter();
  // const { regionName } = router.query;

  // console.log("formik", formik);

  return (
    // <FormikProvider value={formik}>
    //   <div className="contactus-form">
    //     <div className="mb-3">
    //       <label className="form-label" htmlFor="name">
    //         Full Name:
    //       </label>
    //       <input
    //         type="text"
    //         className="form-input"
    //         name="fullName"
    //         {...formik.getFieldProps("fullName")}
    //       />
    //       {touched.fullName && errors.fullName ? (
    //         <div className="alert">{errors.fullName}</div>
    //       ) : null}
    //     </div>
    //     <div className="mb-3">
    //       <label className="form-label" htmlFor="email">
    //         Email:
    //       </label>
    //       <input
    //         type="email"
    //         className="form-input"
    //         name="email"
    //         {...formik.getFieldProps("email")}
    //       />
    //       {touched.email && errors.email ? (
    //         <div className="alert">{errors.email}</div>
    //       ) : null}
    //     </div>
    //     <div className="mb-3">
    //       <label className="form-label" htmlFor="phone">
    //         Phone:
    //       </label>
    //       <input
    //         type="text"
    //         className="form-input"
    //         name="phone"
    //         {...formik.getFieldProps("phone")}
    //       />
    //       {touched.phone && errors.phone ? (
    //         <div className="alert">{errors.phone}</div>
    //       ) : null}
    //     </div>
    //     <div className="mb-3">
    //       <label className="form-label" htmlFor="phone">
    //         Address:
    //       </label>
    //       <input
    //         type="text"
    //         className="form-input"
    //         name="address"
    //         {...formik.getFieldProps("address")}
    //       />
    //       {touched.address && errors.address ? (
    //         <div className="alert">{errors.address}</div>
    //       ) : null}
    //     </div>
    //     <div className="mb-3">
    //       <label className="form-label" htmlFor="suburp">
    //         Suburp:
    //       </label>
    //       <input
    //         type="text"
    //         className="form-input"
    //         name="suburp"
    //         {...formik.getFieldProps("suburp")}
    //       />
    //       {touched.suburp && errors.suburp ? (
    //         <div className="alert">{errors.suburp}</div>
    //       ) : null}
    //     </div>
    //     <div className="mb-3">
    //       <label className="form-label" htmlFor="postCode">
    //         Post Code:
    //       </label>
    //       <input
    //         type="text"
    //         className="form-input"
    //         name="postCode"
    //         {...formik.getFieldProps("postCode")}
    //       />
    //       {touched.postCode && errors.postCode ? (
    //         <div className="alert">{errors.postCode}</div>
    //       ) : null}
    //     </div>
    //     <div className="mb-3">
    //       <label className="form-label" htmlFor="postCode">
    //         Select Country:
    //       </label>

    //       <Select
    //         label={"select"}
    //         value={option}
    //         name="country"
    //         onChange={(v: any) => {
    //           setOption(v);
    //           setFieldValue("country", v.value);
    //         }}
    //         options={countryOption}
    //       />

    //       {touched.country && errors.country ? (
    //         <div className="alert">{errors.country}</div>
    //       ) : null}
    //     </div>
    //     <div className="mb-3">
    //       <label className="form-label" htmlFor="state">
    //         Select State:
    //       </label>

    //       <Select
    //         label={"select"}
    //         value={myState}
    //         name="state"
    //         onChange={(v: any) => {
    //           setMyStateOption(v);
    //           setFieldValue("state", v.value);
    //         }}
    //         options={stateOption}
    //       />

    //       {touched.state && errors.state ? (
    //         <div className="alert">{errors.state}</div>
    //       ) : null}
    //     </div>
    //     <div className="mb-3">
    //       <label className="form-label" htmlFor="message">
    //         Message:
    //       </label>
    //       <textarea
    //         rows={3}
    //         autoComplete="off"
    //         name="message"
    //         {...formik.getFieldProps("message")}
    //         className="form-input"
    //       />
    //       {touched.message && errors.message ? (
    //         <div className="alert">{errors.message}</div>
    //       ) : null}
    //     </div>
    //     <div className="mb-3 relative">
    //       <label className="form-label" htmlFor="securityCode">
    //         Security Code:
    //       </label>
    //       <div>
    //         <div className="canv">{captcha ? captcha : ""}</div>
    //         <div className="reload_href" onClick={handleReload}>
    //           Reload captcha
    //         </div>
    //       </div>

    //       <input
    //         type="text"
    //         className="form-input security-input"
    //         name="securityCode"
    //         {...formik.getFieldProps("securityCode")}
    //       />
    //       {touched.securityCode && errors.securityCode ? (
    //         <div className="alert">{errors.securityCode}</div>
    //       ) : null}
    //     </div>
    //     <div className="flex items-center">
    //       <label htmlFor="newsletter" className="flex items-center">
    //         <input
    //           type="checkbox"
    //           id="newsletter"
    //           name="newsletter"
    //           {...formik.getFieldProps("newsletter")}
    //           className="form-checkbox"
    //         />
    //         <span className="newsletter-text">
    //           Yes, I would like to receive newsletters and marketing materials
    //           from Targus{" "}
    //           <span>{regionName ? capitlizeCase(regionName) : "US"}</span>
    //         </span>
    //       </label>
    //     </div>
    //   </div>
    // </FormikProvider>
    <></>
  );
};

export default ContactUsForm;
