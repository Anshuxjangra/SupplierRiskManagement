import axios from "axios";
// import BuildProperties from "../../BuildProperties";
import ApiConstant from "../../constants/ApiConstant";

import Strings from "../../constants/Strings";
import CASHeUtils from "../../utilities/CASHeUtils";
import { isActiveInternet } from "../../utilities/NetworkCheck";
import ReduxValues from "../ReduxValues";
// import { setActiveStep } from "../slices/stepsSlice";
// import CASHeLogglyManager,{LogLevel} from '../../Utilities/CASHeLogglyManager'
// import createCode from '../../constants/JsPython'
// const PDFJS = require("pdfjs-dist/webpack");
// let actionsStrings = ReduxValues.reduxActions
// import { useNavigate } from 'react-router-dom';

var codec = "asdasdasdas";

let completeNewUrl = `http://13karat-qa.cashe.co.in/o/authorize/?response_type=code&code_challenge=${codec}&client_id=21RDOxYHM2ptod05ZZrCqwUklt9cR2HqlFlesLUV&redirect_uri=http://13karat-qa.cashe.co.in/noexist/callback`;

export const APIMethod = {
  GET: "GET",
  POST: "POST",
};
const queryParams = (params) => {
  return Object.keys(params)
    .map((k) => encodeURIComponent(k) + "=" + encodeURIComponent(params[k]))
    .join("&");
};

// const getEncryptedData = (request, isString) => {
//   if (isString) {
//     return CASHeUtils.getEncryptedText(request)
//   } else {
//     return CASHeUtils.getEncryptedText(JSON.stringify(request))
//   }
// }

// const getChecksum = (data) => {
//   return CASHeUtils.generateAutoCheckSum(data)
// }

// const getDecryptedData = (data) => {
//   return CASHeUtils.getDecryptedText(data)
// }

const retryApiCall = (
  methodType,
  url,
  pathParams,
  //   isNotMINDaURL,
  request,
  //   token,
  //   isEncypted,
  dispatch,
  params
) => {
  FetchData({
    methodType: methodType,
    url: url,
    pathParams: pathParams,
    // isNotMINDaURL: isNotMINDaURL,
    request: request,
    // token: token,
    // isEncypted: isEncypted,
    dispatch: dispatch,
    params: params,
    isRetry: true,
  });
};

// const readFileData = (file) => {
//   return new Promise((resolve, reject) => {
//     const reader = new FileReader();
//     reader.onload = (e) => {
//       resolve(e.target.result);
//     };
//     reader.onerror = (err) => {
//       reject(err);
//     };
//     reader.readAsDataURL(file);
//   });
// };

// const convertPdfToImages = async (file) => {
//   const images = [];
//   const data = await readFileData(file);
//   // const data = file
//   const pdf = await PDFJS.getDocument(data).promise;
//   const canvas = document.createElement("canvas");
//   const page = await pdf.getPage(1);
//   const viewport = page.getViewport({ scale: 1 });
//   const context = canvas.getContext("2d");
//   canvas.height = viewport.height;
//   canvas.width = viewport.width;
//   await page.render({ canvasContext: context, viewport: viewport }).promise;
//   images.push(canvas.toDataURL());

//   canvas.remove();
//   return images;
// }

// const getUploadImages=async (Imagedata)=>{
//     let newfile=  new File([Imagedata], `file.pdf`, {lastModified: new Date().getTime(),type:'application/pdf'});
//     var reqfile = await convertPdfToImages(newfile)
//     let img = reqfile
//     console.log(img[0])
//     return img[0];

// }

const FetchData = async ({
  methodType,
  url,
  pathParams,
  isNotMINDaURL,
  request,
  token,
  isEncypted,
  dispatch,
  params,
  isRetry = false,
  isFile = false,
  customHeader,
  customBaseUrl,
  isHEXEnc,
  isReqToken,
  stopLoading = true,
}) => {
  let baseURL2 = customBaseUrl ? customBaseUrl : "";
  let authData = JSON.parse(localStorage.getItem("authData"));

  console.log("baseURL2", baseURL2);
  console.log(url, "currrent api url test");
  if (!isActiveInternet()) {
    console.log("plz check internet connction");

    throw Error("plz check internet connction");
  }

  let reqHeaders = {
    "Content-Type": "application/json",
  };

  if (customHeader) {
    reqHeaders = customHeader;
  }
  if (token) {
    reqHeaders.Authorization = `Bearer ${token}`;
  } else if (isReqToken === true && authData) {
    reqHeaders.Authorization = `Bearer ${authData.entity.access_token}`;
  }

  if (isEncypted && !isRetry) {
    if (request) {
      request = CASHeUtils.getEncryptedText(JSON.stringify(request));
    }
  }

  if (params) {
    url += (url.indexOf("?") === -1 ? "?" : "&") + params;
  }

  let completeURL = "";

  if (isNotMINDaURL) {
    completeURL = url;
  } else {
    completeURL = `${baseURL2}${url}${pathParams ? pathParams : ""}`;
  }

  console.log("baseURL2+completeURL ", completeURL);

  if (APIMethod.POST === methodType) {
    if (isFile) {
      try {
        const response = await axios.post(completeURL, request, {
          headers: reqHeaders,
          responseType: "blob",
        });
        console.log(response);
        let imgUrl = URL.createObjectURL(response.data);
        if (response && response.data.type === "application/pdf") {
          //   let imgUrlData=await getUploadImages(response.data)
          //   console.log(imgUrlData);
          //   return {imgUrl:imgUrlData,data:response.data}
        } else {
          return { imgUrl, data: response.data };
        }

        // return imgUrl
      } catch (error) {
        return null;
      }
    } else {
      try {
        const res = await axios.post(completeURL, request, {
          headers: reqHeaders,
          timeout: 1000 * 2500,
        });
        console.log(res);
        if (res) {
          if (res.data.status >= 500) {
            let resReqData = {
              methodType,
              url,
              completeURL,
              pathParams,
              completeURL,
              isNotMINDaURL,
              request,
              token,
              isEncypted,
              params,
              error: res,
            };
            res.data.entity = CASHeUtils.getDecryptedText(res.data.entity);
            dispatch({
              type: ReduxValues.globalActions.SET_IS_POP_OPEN,
              isOpen: true,
              msg: res.data
                ? res.data.entity
                  ? `${res.data.entity.toString().toUpperCase()}`
                  : res.data.statusType
                  ? res.data.statusType
                  : "Something went wrong!"
                : "Something went wrong!",
              cancleBtntxt: "OK",
              // showRedirection: true,
              navigatetohome: true,
              failureHandler: null,
            });
            dispatch({
              type: "SET_IS_LOADING",
              isLoading: false,
            });

            dispatch({
              type: "SET_IS_ANIMATION_LOADING",
              isAnimationLoading: false,
            });
            return;
          } else if (
            res.data.status === 400 ||
            res.data.statusType === "BAD_REQUEST"
          ) {
            if (res.data.entity && isEncypted) {
              res.data.entity = CASHeUtils.getDecryptedText(res.data.entity);
            }
            dispatch({
              type: "SET_IS_POP_OPEN",
              isOpen: true,
              msg:
                res.data && res.data.entity
                  ? res.data.entity
                  : res.data.statusType
                  ? res.data.statusType
                  : "Something went wrong!",
              cancleBtntxt: "OK",
              showRedirection: false,
            });
            dispatch({
              type: "SET_IS_LOADING",
              isLoading: false,
            });
            dispatch({
              type: "SET_IS_ANIMATION_LOADING",
              isAnimationLoading: false,
            });
            return;
          } else if (res.data.status === 401 && res.data["data"]) {
            if (res.data["entity"] && isEncypted) {
              res.data.entity = CASHeUtils.getDecryptedText(res.data.entity);
            }
            // dispatch({
            //   type: 'SET_IS_POP_OPEN',
            //   isOpen: true,
            //   msg: `Session expired,Please login again!\n ${res.data.entity}`,
            //   cancleBtntxt: 'OK',
            //   shouldLogout:true,
            //   showRedirection: false,
            //   navigatetohome: true,
            //   failureHandler: null,

            // })
            // dispatch({
            //   type: 'SET_IS_LOADING',
            //   isLoading: false,
            // })

            localStorage.removeItem("authData");
            sessionStorage.clear();
            // window.location.href = BuildProperties.getHostedUrl();
            return;
          } else if (
            res.data.status > 401 &&
            url != ApiConstant.merchant_verifyOtp
          ) {
            dispatch({
              type: "SET_IS_POP_OPEN",
              isOpen: true,
              msg: "Something went wrong! try re-login again.",
              cancleBtntxt: "OK",
              showRedirection: false,
              navigatetohome: true,
              failureHandler: null,
            });

            dispatch({
              type: "SET_IS_LOADING",
              isLoading: false,
            });
            return;
          } else {
            if (isEncypted) {
              let decResponse = CASHeUtils.getDecryptedText(
                CASHeUtils.removeAllWhiteSpaces(res.data.entity)
              );
              if (decResponse == "true") {
                decResponse = true;
              } else if (decResponse == "false") {
                decResponse = false;
              } else {
                decResponse = decResponse;
              }

              res.data.entity = decResponse;
              // CASHeLogglyManager.log(LogLevel.response,res)
              let resReqData = {
                methodType,
                url,
                completeURL,
                pathParams,
                isNotMINDaURL,
                request,
                token,
                isEncypted,
                params,
                response: res,
              };
              // dispatch(customerLastApicall(resReqData))
              dispatch({
                type: "SET_IS_LOADING",
                isLoading: false,
              });

              return res.data;
            } else {
              // CASHeLogglyManager.log(LogLevel.response,res)
              if (stopLoading) {
                dispatch({
                  type: "SET_IS_LOADING",
                  isLoading: false,
                });
              }

              return res.data;
            }
          }
        }
      } catch (error) {
        console.log("response error:", error);
        let resReqData = {
          methodType,
          url,
          completeURL,
          pathParams,
          isNotMINDaURL,
          request,
          token,
          isEncypted,
          params,
          error: error,
        };
        if (
          error.message === "timeout of 25000ms exceeded" ||
          error.message.includes("timeout")
        ) {
          // CASHeLogglyManager.log(LogLevel.webServiceError,{remark:"timeout of 25000ms exceeded",methodType, url,completeURL, pathParams, isNotMINDaURL, request, token,isEncypted,params ,error:error})
          dispatch({
            type: "SET_IS_POP_OPEN",
            isOpen: true,
            msg: "OPPS,Your internet is unstable please retry!",
            cancleBtntxt: "Retry",
            failureHandler: () =>
              retryApiCall(
                methodType,
                url,
                pathParams,
                isNotMINDaURL,
                request,
                token,
                isEncypted,
                dispatch,
                params
              ),
            // showRedirection:true,
          });
        } else {
          // CASHeLogglyManager.log(LogLevel.webServiceError,error)
          if (error.response.status === 401) {
            localStorage.removeItem("authData");
            sessionStorage.clear();
            // window.location.href = BuildProperties.getHostedUrl();
            // dispatch({
            //   type: 'SET_IS_POP_OPEN',
            //   isOpen: true,
            //   msg: 'Session expired,Please login again!',
            //   shouldLogout:true,
            //   cancleBtntxt: 'OK',
            //   navigatetohome: true,
            //   failureHandler: null,
            // })
          } else if (error.response.status === 400) {
            if (error.response["statusText"] === "Bad Request") {
              dispatch({
                type: "SET_IS_POP_OPEN",
                isOpen: true,
                msg: error.response["statusText"]
                  ? error.response["statusText"]
                  : "Bad Request",
                cancleBtntxt: "OK",
                navigatetohome: true,
                failureHandler: null,
              });
            } else {
              let errorMsg = "";
              if (error.response["data"]) {
                errorMsg = Object.keys(error.response.data).map((ele) => {
                  return <p> {error.response.data[ele][0]}</p>;
                });
              }
              dispatch({
                type: "SET_IS_POP_OPEN",
                isOpen: true,
                msg: errorMsg,
                cancleBtntxt: "OK",
                failureHandler: null,
              });
            }
          } else if (error.response.status >= 500) {
            dispatch({
              type: "SET_IS_POP_OPEN",
              isOpen: true,
              msg: error
                ? error["response"] &&
                  `${error.response.data.error.toString().toUpperCase()}`
                : "Someting went worng",
              cancleBtntxt: "OK",
              showRedirection: false,
              navigatetohome: false,
              failureHandler: null,
            });
          } else {
            return error["response"] ? error.response : null;
          }
        }
      }
    }
  } else if (APIMethod.GET === methodType) {
    if (isFile) {
      const response = await axios.get(completeURL, {
        headers: reqHeaders,
        responseType: "blob",
      });
      console.log(response);
      let imgUrl = URL.createObjectURL(response.data);
      return imgUrl;
    } else {
      try {
        const res = await axios.get(completeURL, {
          headers: reqHeaders,
          // timeout: 1000 * 25000,
        });
        console.log(res);
        if (res && res.data) {
          if (res.data.status >= 500) {
            let resReqData = {
              methodType,
              url,
              completeURL,
              pathParams,
              isNotMINDaURL,
              request,
              token,
              isEncypted,
              params,
              error: res,
            };
            // dispatch(customerLastApicall(resReqData))
            // CASHeLogglyManager.log(LogLevel.webServiceError,res)
            if (isEncypted && res.data.entity) {
              res.data.entity = CASHeUtils.getDecryptedText(res.data.entity);
            }
            dispatch({
              type: "SET_IS_POP_OPEN",
              isOpen: true,
              msg:
                res.data && res.data.entity
                  ? res.data.entity
                    ? `${res.data.entity}`
                    : Strings.errorMsg.wentwrong
                  : Strings.errorMsg.wentwrong,
              cancleBtntxt: "OK",
              showRedirection: true,
            });
            dispatch({
              type: "SET_IS_LOADING",
              isLoading: false,
            });

            dispatch({
              type: "SET_IS_ANIMATION_LOADING",
              isAnimationLoading: false,
            });

            return;
          } else if (res.data.status === 401) {
            localStorage.removeItem("authData");
            sessionStorage.clear();
            // window.location.href = BuildProperties.getHostedUrl();
            // dispatch({
            //   type: 'SET_IS_POP_OPEN',
            //   isOpen: true,
            //   msg: 'Session expired,Please login again!',
            //   shouldLogout:true,
            //   cancleBtntxt: 'OK',
            //   showRedirection: false,
            //   navigatetohome: true,
            //   failureHandler: null,
            // })
          } else if (res.data.status > 401) {
            dispatch({
              type: "SET_IS_POP_OPEN",
              isOpen: true,
              msg: "Something went wrong! try re-login again.",
              cancleBtntxt: "OK",
              showRedirection: false,
              navigatetohome: true,
              failureHandler: null,
            });
          } else {
            if (isEncypted) {
              let decResponse = null;

              if (res.data.entity) {
                decResponse = CASHeUtils.getDecryptedText(
                  CASHeUtils.removeAllWhiteSpaces(res.data.entity)
                );
              }
              if (decResponse == "true") {
                decResponse = true;
              } else if (decResponse == "false") {
                decResponse = false;
              } else {
                decResponse = decResponse;
              }
              res.data.entity = decResponse;

              let resReqData = {
                methodType,
                url,
                completeURL,
                pathParams,
                isNotMINDaURL,
                request,
                token,
                isEncypted,
                params,
                response: res,
              };
              // dispatch(customerLastApicall(resReqData))

              // CASHeLogglyManager.log(LogLevel.response,res)
              dispatch({
                type: "SET_IS_LOADING",
                isLoading: false,
              });
              return res.data;
            } else {
              dispatch({
                type: "SET_IS_LOADING",
                isLoading: false,
              });
              let resReqData = {
                methodType,
                url,
                completeURL,
                pathParams,
                isNotMINDaURL,
                request,
                token,
                isEncypted,
                params,
                response: res,
              };
              // dispatch(customerLastApicall(resReqData))

              // CASHeLogglyManager.log(LogLevel.response,res)
              return res.data;
            }
          }
        }
      } catch (error) {
        console.log(error.rawmsg);

        // dispatch(customerLastApicall(resReqData))
        if (
          error.message === "timeout of 25000ms exceeded" ||
          error.message.includes("timeout")
        ) {
          // CASHeLogglyManager.log(LogLevel.webServiceError,{remark:"timeout of 25000ms exceeded",methodType, url,completeURL, pathParams, isNotMINDaURL, request, token,isEncypted,params ,error:error})
          dispatch({
            type: "SET_IS_POP_OPEN",
            isOpen: true,
            msg: "OPPS,Your internet is unstable please retry!",
            cancleBtntxt: "Retry",
            failureHandler: () =>
              retryApiCall(
                methodType,
                url,
                pathParams,
                isNotMINDaURL,
                request,
                token,
                isEncypted,
                dispatch,
                params
              ),

            // showRedirection:true,
          });
        } else {
          // CASHeLogglyManager.log(LogLevel.webServiceError,error)
          if (error.response.status === 401) {
            localStorage.removeItem("authData");
            sessionStorage.clear();
            // window.location.href = BuildProperties.getHostedUrl();
            // dispatch({
            //   type: 'SET_IS_POP_OPEN',
            //   isOpen: true,
            //   msg: 'Session expired,Please login again!',
            //   shouldLogout:true,
            //   cancleBtntxt: 'OK',
            //   showRedirection: true,
            //   navigatetohome: true,
            //   failureHandler: null,
            // })
          } else if (error.response.status === 500) {
            dispatch({
              type: "SET_IS_POP_OPEN",
              isOpen: true,
              msg: error.response["statusText"]
                ? error.response["statusText"]
                : error.response.data["error"]
                ? error.response.data["error"]
                : "Server Error!",
              cancleBtntxt: "OK",
            });
            return {
              errorAPi: url,
              error: "error",
              isErrorOccure: true,
              response: error.response,
            };
          } else if (error.response.status > 500) {
            dispatch({
              type: "SET_IS_POP_OPEN",
              isOpen: true,
              msg: error
                ? error.response.data.error
                  ? `${error.response.data.error.toString().toUpperCase()}`
                  : Strings.errorMsg.wentwrong
                : Strings.errorMsg.wentwrong,
              cancleBtntxt: "OK",
            });
          } else {
            return {
              errorAPi: url,
              error: "error",
              isErrorOccure: true,
              response: error.response,
            };
          }
        }
      }
    }
  }
};

//api calling
export const setIsLoading = (flag) => {
  return {
    type: "SET_IS_LOADING",
    isLoading: flag,
  };
};
//get call
// export const fetchAllDomains = () => {
//   return async (dispatch) => {
//     try {
//       const res = await FetchData({
//         methodType: APIMethod.GET,
//         url: "https://ems.unominda.com/api/v1/getdomainbusinessplant",
//         isReqToken: false,
//         isNotMINDaURL: false,
//         dispatch: dispatch,
//         isEncypted: false,
//         // request: request,  //for post requests to send the payload
//       });
//       if (res) {
//         dispatch({
//           type: ReduxValues.RestApiActions.SET_ALL_DOMAINS,
//           payload: res,
//         });
//       }

//       // dispatch(setIsLoading(false));

//       // dispatch(setIsLoading(false));
//       // if (res && !res["isErrorOccure"]) {
//       //   dispatch({
//       //     type: ReduxValues.RestApiActions.FETCH_PROFILE,
//       //     payload: res,
//       //   });
//       //   if (res["aadhar_number"]) {
//       //     dispatch({
//       //       type: ReduxValues.RestApiActions.SET_AADHAR_NUMBER,
//       //       aadharNumber: res["aadhar_number"],
//       //     });
//       //   }
//       //   callback(res);
//       // } else if (res && res["isErrorOccure"]) {
//       //   dispatch({
//       //     type: ReduxValues.globalActions.SET_IS_POP_OPEN,
//       //     isOpen: true,
//       //     msg: res.response.data["error"],
//       //     cancleBtntxt: "OK",
//       //     // showRedirection: true,
//       //     navigatetohome: true,
//       //     // failureHandler: null,
//       //   });
//       // } else {
//       //   console.log("Login response:", res);
//       //   callback({
//       //     isErrorOccure: true,
//       //     errorUrl: ApiConstant.userProfleDetailsApi,
//       //     errorText: "Something went wrong!",
//       //     ...res,
//       //   });
//       // }
//     } catch (error) {
//       console.log("validate error", error);
//     }
//   };
// };
//post call
export const fetchAllDomains = (request, callback) => {
  return async (dispatch) => {
    try {
      const res = await FetchData({
        methodType: APIMethod.GET,
        url: ApiConstant.domainsData,
        isReqToken: false,
        isNotMINDaURL: false,
        dispatch: dispatch,
        isEncypted: false,
        // request: request,
      });

      if (res) {
        dispatch(setIsLoading(false));
        //swapping the first two objects in the res work starts
        let res1 = res;
        let temp = res1[1];
        res1[1] = res1[0];
        res1[0] = temp;
        //swapping the first two objects in the res work ends
        dispatch({
          type: ReduxValues.RestApiActions.SET_ALL_DOMAINS,
          payload: res1,
        });

        // Store the accessToken in localStorage
        // localStorage.setItem("token", res.accessToken);

        // Call the callback with the successful response
        if (callback) {
          callback(res);
        }
      } else {
        // dispatch(setIsLoading(false));
        const errorResponse = {
          isErrorOccure: true,
          errorUrl: ApiConstant.login,
          errorText: "Something went wrong!",
          ...res,
        };

        // Call the callback with the error response
        if (callback) {
          callback(errorResponse);
        }
      }
    } catch (error) {
      // dispatch(setIsLoading(false));
      // Call the callback with an error object
      if (callback) {
        callback({
          isErrorOccure: true,
          errorText: "Network error occurred",
        });
      }
    }
  };
};
export const fetchPlants = (request, callback) => {
  return async (dispatch) => {
    try {
      const res = await FetchData({
        methodType: APIMethod.POST,
        url: ApiConstant.mindaApi,
        isReqToken: false,
        isNotMINDaURL: false,
        dispatch: dispatch,
        isEncypted: false,
        request: request,
      });

      if (res) {
        // dispatch({
        //   type: ReduxValues.RestApiActions.SET_ALL_DOMAINS,
        //   payload: res,
        // });

        // Store the accessToken in localStorage
        // localStorage.setItem("token", res.accessToken);

        // Call the callback with the successful response
        if (callback) {
          callback(res);
        }
      } else {
        // dispatch(setIsLoading(false));
        const errorResponse = {
          isErrorOccure: true,
          errorUrl: ApiConstant.login,
          errorText: "Something went wrong!",
          ...res,
        };

        // Call the callback with the error response
        if (callback) {
          callback(errorResponse);
        }
      }
    } catch (error) {
      // dispatch(setIsLoading(false));
      // Call the callback with an error object
      if (callback) {
        callback({
          isErrorOccure: true,
          errorText: "Network error occurred",
        });
      }
    }
  };
};
export const fetchCategories = (request, callback) => {
  return async (dispatch) => {
    try {
      const res = await FetchData({
        methodType: APIMethod.POST,
        url: ApiConstant.mindaApi,
        isReqToken: false,
        isNotMINDaURL: false,
        dispatch: dispatch,
        isEncypted: false,
        request: request,
      });

      if (res) {
        dispatch(setIsLoading(false));

        if (callback) {
          callback(res);
        }
      } else {
        dispatch(setIsLoading(false));
        const errorResponse = {
          isErrorOccure: true,
          errorUrl: ApiConstant.login,
          errorText: "Something went wrong!",
          ...res,
        };

        // Call the callback with the error response
        if (callback) {
          callback(errorResponse);
        }
      }
    } catch (error) {
      dispatch(setIsLoading(false));
      // dispatch(setIsLoading(false));
      // Call the callback with an error object
      if (callback) {
        callback({
          isErrorOccure: true,
          errorText: "Network error occurred",
        });
      }
    }
  };
};
export const validateToken = (customHeader, queryParams, callback) => {
  return async (dispatch) => {
    try {
      const res = await FetchData({
        methodType: APIMethod.GET,
        url: ApiConstant.validateToken,
        isReqToken: false,
        isNotMINDaURL: false,
        dispatch: dispatch,
        isEncypted: false,
        customHeader: customHeader,
        params: queryParams,
      });

      if (res[0].Status === "Success") {
        if (callback) {
          callback(res);
        }
      } else {
        console.log("error occured in validation api");
         window.location.href = "https://sparsh.unominda.com/index.aspx";
        localStorage.removeItem("token");
        const errorResponse = {
          isErrorOccure: true,
          errorUrl: ApiConstant.validateToken,
          errorText: "Something went wrong!",
          ...res,
        };
        // Call the callback with the error response
        if (callback) {
          callback(errorResponse);
        }
      }
    } catch (error) {
      console.log("catch error occured in validation api");
      // window.location.href = "https://sparsh.unominda.com/index.aspx";
      localStorage.removeItem("token");
      if (callback) {
        callback({
          isErrorOccure: true,
          errorText: "Network error occurred",
        });
      }
    }
  };
};
