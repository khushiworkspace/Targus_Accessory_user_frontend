// components/ErrorBoundary.js
import React from "react";
// import reqUser from "@/fetchers/reqUser";
import Image from "next/image";
//Send the unwanted crash details to the development team
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      hasError: false,
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("Client-side error in component:", error);
    // Update state to trigger rendering of the custom error page
    if (this.props.onError) {
      this.props.onError();
    }
    this.setState({ hasError: true });
    const serializedError = {
      message: error.message,
      name: error.name,
      stack: error.stack,
      componentStack: errorInfo.componentStack,
    };
    let errorLog = {
      data: JSON.stringify({ serializedError }),
    };
    console.log("in boundary error",window.location)
    try {
    //   const isProduction = process.env.NODE_ENV === "production";
    //   // Check if the application is running in production mode
    //   if (isProduction) {
        
    //     reqUser.sendErrorLog(errorLog);
    //   }
    
    } catch (error) {
      console.log(error);
    }
    // You can send this error information to your server or a logging service
  }

  render() {
    if (this.state.hasError) {
      // Render the custom error page
      return (
        <div className="flex justify-center text-center items-center h-[100vh]">
          <div className="">
            <div className="flex mb-[15px] justify-center text-center items-center">
              <Image
                src={"/assests/images/targus-logo.jpg"} // Relative path to your image
                alt={"Targus_Logo"}
                width={400} // Width of the image
                height={250} // Height of the image
                loading="eager"
                priority={true}
              />
            </div>
            <p>Site under maintenance</p>
            <p>We apologize for the inconvenience. Please try again later.</p>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
