const BASE_URL = "https://api.mediafusion.ai/";
import { logoutHelper } from '../../utils/logoutHelper';
import { toast } from "react-hot-toast";
import { Trash2, CheckCircle } from "lucide-react";
import { format } from "date-fns";

export const normalizeDateForBackend = (date) => {
  if (!date) return "";
  try {
    return format(new Date(date), "yyyy-MM-dd HH:mm:ss"); // Ktor-friendly format
  } catch {
    return "";
  }
};

export const googleLogin = async (email, name, profileImage) => {
  const url = `${BASE_URL}api/user/loginByGoogle`;
  const formData = new FormData();
  formData.append("name", name);
  formData.append("email", email);
  formData.append("profileImage", profileImage);

  try {
    const response = await fetch(url, {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      const result = await response.json();
      // console.log("Response Data:", result);

      if (result.Token) {
        localStorage.setItem("authToken", result.Token);
        // console.log("Token saved to localStorage.");
      }
      return result;
    } else {
      console.error("Error: " + response.statusText);
      return null;
    }
  } catch (error) {
    console.error("Fetch Error:", error.message);
    throw error;
  }
};

///////////////////////////////////////////////////////

export const loginUser = async (email, password) => {
  const formData = new FormData();
  formData.append("email", email);
  formData.append("password", password);

  try {
    const response = await fetch(`${BASE_URL}api/user/login`, {
      method: "POST",
      body: formData,
    });

    if (response.ok) {
      const result = await response.json();
      return result;
    } else {
      const error = await response.json();
      throw new Error(error.message || "An error occurred during login");
    }
  } catch (error) {
    throw new Error("An error occurred while logging in");
  }
};


////////////////////////////////////////////////////////////

export const registerUser = async (data) => {
  const formData = new FormData();
  formData.append("name", data.name);
  formData.append("email", data.email);
  formData.append("password", data.password);

  try {
    const response = await fetch(`${BASE_URL}api/user/register`, {
      method: "POST",
      body: formData,
    });

    // console.log("Response Status:", response.status);

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Error Response:", errorText);

      // Check if the error message corresponds to a user already existing
      if (response.status === 409) {
        toast.error("User already exists. Please try with a different email.");
      }

      if (response.status === 401) {
        toast.error("Session expired. Please login again.");
        logoutHelper();
        return;
      }
      return null;

    }

    const responseText = await response.text();
    // console.log("Response Body:", responseText);

    try {
      const responseData = JSON.parse(responseText);
      // console.log("Parsed Response:", responseData);
      return responseData;
    } catch (jsonError) {
      console.error("Failed to parse response as JSON:", jsonError);
      throw new Error("Invalid response format.");
    }
  } catch (error) {
    console.error("Error during registration:", error.message);
    throw error;
  }
};

////////////////////////////////////////////////////

export const sendOtp = async (email) => {
  const formData = new FormData();
  formData.append("email", email);

  const response = await fetch(`${BASE_URL}api/user/sendOTP`, {
    method: "POST",
    body: formData,
  });

  if (!response.ok) {
    const data = await response.json();
    throw new Error(data.message || "OTP request failed");
  }

  return await response.json();
};


///////////////////////////////////////////////


export const fetchPipelinesData = async () => {
  try {
    const authToken = localStorage.getItem('authToken'); // Get the auth token from localStorage

    if (!authToken) {
      toast.error("Authorization token not found.");
      logoutHelper();
      return;
    }

    const myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${authToken}`); // Correct template literal syntax

    const requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow",
    };

    const response = await fetch("https://api.mediafusion.ai/api/pipelines/getUserPipelines",
      requestOptions
    );

    if (response.status === 401) {
      toast.error("Session expired. Please login again.");
      logoutHelper();
      return;
    }

    if (!response.ok) {
      throw new Error("Failed to fetch pipelines.");
    }

    const result = await response.json(); // Parse the JSON response
    return result;
  } catch (err) {
    throw new Error("Error fetching data: " + err.message);
  }
};


////////////////////////////////////////

export const handleDelete = (pipelineID, setPipelineList, onSuccess) => {
  const title = "this pipeline";

  toast.custom((t) => (
    <div
      className={`w-full max-w-sm bg-white shadow-lg border border-gray-200 rounded-lg p-4 transition-all duration-300 ease-out ${t.visible ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
        }`}
    >
      <div className="flex items-start gap-3">
        <Trash2 className="text-red-500 mt-1" size={20} />
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-800 mb-1">Confirm Delete</p>
          <p className="text-sm text-gray-600">
            Are you sure you want to delete <strong>{title}</strong>? This cannot be undone.
          </p>
          <div className="flex justify-end gap-2 mt-4">
            <button
              onClick={() => toast.dismiss(t.id)}
              className="px-3 py-1.5 text-sm rounded-md border border-gray-300 text-gray-700 hover:bg-gray-100 transition cursor-pointer"
            >
              Cancel
            </button>
            <button
              onClick={async () => {
                toast.dismiss(t.id);
                try {
                  const token = localStorage.getItem("authToken");
                  if (!token) {
                    toast.error("Please sign in first");
                    return;
                  }

                  const response = await fetch(
                    `https://api.mediafusion.ai/api/pipelines/deleteSinglePipeline`,
                    {
                      method: "DELETE",
                      headers: {
                        Authorization: `Bearer ${token}`,
                        "Content-Type": "application/x-www-form-urlencoded",
                      },
                      body: new URLSearchParams({ pipelineID }),
                    }
                  );

                  if (!response.ok) {
                    const errorData = await response.json();
                    toast.error(errorData.message || "Failed to delete pipeline");
                    throw new Error(errorData.message || "Failed to delete pipeline");
                  }

                  toast.success("Pipeline deleted successfully!");

                  if (setPipelineList) {
                    setPipelineList((prev) =>
                      Array.isArray(prev) ? prev.filter((item) => item.pipelineID !== pipelineID) : prev
                    );
                  }

                  if (onSuccess) onSuccess();
                } catch (error) {
                  console.error("Delete failed:", error.message);
                  toast.error("Delete failed. Please try again.");
                }
              }}
              className="px-3 py-1.5 text-sm rounded-md bg-red-600 text-white hover:bg-red-700 transition flex items-center gap-1 cursor-pointer"
            >
              <CheckCircle size={16} />
              Yes, Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  ));
};

//////////////////////////////////

export const createPipeline = async ({
  token,
  platform,
  formData,
  pipelineType,
  getPlatformID,
  setIsSubmitting,
  toast,
  setFormData
}) => {
  if (!token) {
    toast.error('🔑 Authentication token not found. Please login.');
    return { success: false, error: 'Authentication token not found' };
  }

  if (formData.blogLastUpdatedDate) {
    formData.blogLastUpdatedDate = normalizeDateForBackend(
      formData.blogLastUpdatedDate
    );
  }

  if (platform === 'instagram') {
    toast.info('⏳ Instagram integration is currently in progress. Coming soon!');
    return { success: false, error: 'Instagram integration not available' };
  }

  setIsSubmitting(true);

  try {
    const formDataToSend = new FormData();
    formDataToSend.append('title', formData.title);
    formDataToSend.append('description', formData.description);
    formDataToSend.append('businessPage', formData.businessPage);
    formDataToSend.append('privacyStatus', formData.privacyStatus);
    formDataToSend.append('platform', platform);
    // formDataToSend.append('platformID', getPlatformID());
    formDataToSend.append('aspectRatio', formData.aspectRatio);

    if (platform === 'facebook') {
      if (!formData.pageId) {
        throw new Error('Please select a Facebook page');
      }
      formDataToSend.append('pageId', formData.pageId);
      // console.log('Submitting with Facebook Page ID:', formData.pageId);
    }

    let endpoint = '';
    switch (pipelineType) {
      case 'clip':
        endpoint = 'https://api.mediafusion.ai/api/pipelines/createClipBasePipeline';
        formDataToSend.append('tags', formData.tags);
        formDataToSend.append('interval', formData.interval);
        formDataToSend.append('clipLength', formData.clipLength);
        formDataToSend.append('totalDuration', formData.totalDuration);

        formData.episodeModel?.episodesList?.forEach((episode, episodeIndex) => {
          (episode.videos || []).forEach((video, videoIndex) => {
            if (video) {
              formDataToSend.append(`video_${episodeIndex + 1}_${videoIndex}`, video);
            }
          });

          if (episode.backgroundMusic) {
            formDataToSend.append(`backgroundMusic_${episodeIndex + 1}`, episode.backgroundMusic);
          }

          if (episode.narrativeAudio) {
            formDataToSend.append(`narrativeAudio_${episodeIndex + 1}`, episode.narrativeAudio);
          }

          formDataToSend.append(`clipLength_${episodeIndex + 1}`, episode.clipLength);
          formDataToSend.append(`totalDuration_${episodeIndex + 1}`, episode.totalDuration);
        });

        break;

      case 'image':
        endpoint = 'https://api.mediafusion.ai/api/pipelines/createTextImagesPipeline';
        formDataToSend.append('tags', formData.tags);
        formDataToSend.append('interval', formData.interval);
        formDataToSend.append('numberOfImages', formData.numberOfImages);

        // Handle top bar
        formDataToSend.append('topText', formData.topText);
        formDataToSend.append('topTextColor', formData.topTextColor);
        formDataToSend.append('topTextSize', formData.topTextSize);
        formDataToSend.append('topAlignment', formData.topAlignment);
        formDataToSend.append('topFont', formData.topFont);
        if (Array.isArray(formData.topBarIcons)) {
          formData.topBarIcons.forEach((item, index) => {
            const file = item.file instanceof File ? item.file : null;
            if (file) {
              formDataToSend.append('topBarIcons', file);
            }
          });
        }

        // Handle middle bar
        formDataToSend.append('middleText', formData.middleText);
        formDataToSend.append('middleTextColor', formData.middleTextColor);
        formDataToSend.append('middleTextSize', formData.middleTextSize);
        formDataToSend.append('middleAlignment', formData.middleAlignment);
        formDataToSend.append('middleFont', formData.middleFont);
        if (Array.isArray(formData.middleBarIcons)) {
          formData.middleBarIcons.forEach((item, index) => {
            const file = item.file instanceof File ? item.file : null;
            if (file) {
              formDataToSend.append('middleBarIcons', file);
            }
          });
        }

        // Handle bottom bar 
        formDataToSend.append('bottomText', formData.bottomText);
        formDataToSend.append('bottomTextColor', formData.bottomTextColor);
        formDataToSend.append('bottomTextSize', formData.bottomTextSize);
        formDataToSend.append('bottomAlignment', formData.bottomAlignment);
        formDataToSend.append('bottomFont', formData.bottomFont);
        if (Array.isArray(formData.bottomBarIcons)) {
          formData.bottomBarIcons.forEach((item, index) => {
            const file = item.file instanceof File ? item.file : null;
            if (file) {
              formDataToSend.append('bottomBarIcons', file);
            }
          });
        }

        // Handle media files
        formData.mediaFilePathList.forEach((file, index) => {
          formDataToSend.append(`mediaFilePathList[${index}]`, file);
        });
        break;

      case 'live':
        endpoint = 'https://api.mediafusion.ai/api/pipelines/createLiveStreamPipeline';
        formDataToSend.append('scheduledStartTime', formData.scheduledStartTime);
        break;

      case 'blog':
      case 'product': {
        endpoint = 'https://api.mediafusion.ai/api/pipelines/createOrUpdatePipeline';

        const user = JSON.parse(localStorage.getItem("user"));
        const userId = user?._id || user?.userId || "";

        // Determine voice model based on selection
        let voiceModelConfig = {};
        if (formData.selectVoice === 'Custom' && formData.customVoiceModel) {
          voiceModelConfig = formData.customVoiceModel;
        } else {
          const defaultVoiceModels = {
            'Male': {
              voiceModelId: "0",
              userId: "",
              modelName: "Male",
              modelKey: "maleVoice.wav",
              modelUrl: "https://api.mediafusion.ai/comfy/api/view?filename=maleVoice.wav&type=input&subfolder="
            },
            'Female': {
              voiceModelId: "1",
              userId: "",
              modelName: "Female",
              modelKey: "femaleVoice.wav",
              modelUrl: "https://api.mediafusion.ai/comfy/api/view?filename=femaleVoice.wav&type=input&subfolder="
            }
          };

          voiceModelConfig = defaultVoiceModels[formData.selectVoice] || defaultVoiceModels['Male'];
        }

        const jsonPayload = {
          pipelineID: "",
          userId: userId,
           pipelineType: pipelineType === "product" ? "ProductBase" : "BlogBase",
          pipelineName: formData.pipelineName,
          platform: platform,
          description: formData.description,
          tags: formData.tags.split(',').map(tag => tag.trim()),
          privacyStatus: formData.privacyStatus,
          aspectRatio: formData.aspectRatio || "16/9",
          blogWebsiteLink: formData.isManual ? '' : formData.blogWebsiteLink,
          blogContent: formData.isManual ? formData.blogContent : '',
          title: formData.isManual ? formData.title : '',
          contentStyle: formData.contentStyle,
          contentDuration: formData.contentDuration,
          contentType: formData.contentType,
          imageGenerationAgent: formData.imageGenerationAgent,
          underwritingAgent: formData.underwritingAgent,
          blogLastUpdatedDate: formData.blogLastUpdatedDate,
          interval: formData.interval ? parseInt(formData.interval) : 6,
         intervalType: formData.intervalType ? formData.intervalType : "Hours",
          blogContentCount: parseInt(formData.blogContentCount),
          mediaFilePathList: [],
          backgroundMusic: [],
          scheduledStartTime: "",
          streamKey: "",
          broadcastId: "",
          pageId: formData.pageId || "",
          pageAccessToken: "",
          customVoiceModel: voiceModelConfig,
          isAuthorized: false,
          pipelineAutoPublishStatus: "Auto Publish Disabled",
          productWebsiteLink: formData.productWebsiteLink,
          topBar: {
            text: formData.topText || '',
            textColor: formData.topTextColor || 'white',
            textSize: parseInt(formData.topTextSize || 30),
            alignment: formData.topAlignment || 'center',
            font: formData.topFont || '',
            icons: []
          },
          middleBar: {
            text: formData.middleText || '',
            textColor: formData.middleTextColor || 'white',
            textSize: parseInt(formData.middleTextSize || 50),
            alignment: formData.middleAlignment || 'center',
            font: formData.middleFont || '',
            icons: []
          },
          bottomBar: {
            text: formData.bottomText || '',
            textColor: formData.bottomTextColor || 'white',
            textSize: parseInt(formData.bottomTextSize || 30),
            alignment: formData.bottomAlignment || 'center',
            font: formData.bottomFont || '',
            icons: []
          },
          episodeModel: {
            episodesList: []
          }

          
        };

        const response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(jsonPayload)
        });

        if (!response.ok) {
          const errorData = await response.json();
          throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
        }

        const result = await response.json();
        toast.success('Pipeline Created successfully!');

        setFormData();
        return { success: true, data: result };

      }
      default:
        throw new Error('Invalid pipeline type');
    }

    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
      body: formDataToSend
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    // console.log("result of create pipline", result);
    toast.success('Pipeline Created successfully!');

    // Reset form after success
    setFormData({
      title: '',
      description: '',
      privacyStatus: 'private',
      pageId: '',
      tags: '',
      interval: '5',
      aspectRatio: '16/9',
      scheduledStartTime: '',
      topText: '',
      middleText: '',
      bottomText: '',
      topFont: '',
      middleFont: '',
      bottomFont: '',
      topTextColor: 'white',
      middleTextColor: 'white',
      bottomTextColor: 'white',
      topTextSize: '30',
      middleTextSize: '50',
      bottomTextSize: '30',
      topAlignment: 'center',
      middleAlignment: 'center',
      bottomAlignment: 'center',
      numberOfImages: '2',
      blogLastUpdatedDate:'',
      topBarIcons: null,
      middleBarIcons: null,
      bottomBarIcons: null,
      mediaFilePathList: [],
      clipLength: '5',
      totalDuration: '20',
      stages: [
        {
          videos: [],
          backgroundMusic: null,
          narrativeAudio: null
        }
      ]
    });

    return { success: true, data: result };

  } catch (error) {
    console.error('Error submitting form:', error);
    toast.error(`${error.message || 'Error submitting form. Please try again.'}`);
    return { success: false, error: error.message };
  } finally {
    setIsSubmitting(false);
  }
};


/////////////////////////////////////


export const deleteSinglePipeline = async (pipelineID) => {
  try {
    const authToken = localStorage.getItem('authToken'); // Get the auth token from localStorage

    if (!authToken) {
      throw new Error("Authorization token not found.");
    }

    const myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${authToken}`); // Bearer token correctly added

    const formdata = new FormData();
    formdata.append("pipelineID", pipelineID);

    const requestOptions = {
      method: "DELETE",
      headers: myHeaders,
      body: formdata,
      redirect: "follow",
    };

    const response = await fetch(
      "https://api.mediafusion.ai/api/pipelines/deleteSinglePipeline",
      requestOptions
    );

    if (!response.ok) {
      throw new Error("Failed to delete pipeline.");
    }

    const result = await response.text(); // Server returns text (not JSON)
    return result;
  } catch (err) {
    throw new Error("Error deleting pipeline: " + err.message);
  }
};


/////////////////////////////////////

export async function updatePipelineStatus(pipelineID, status) {
  const token = localStorage.getItem('authToken');

  if (!token) {
    console.error('No auth token found in localStorage');
    return;
  }

  const myHeaders = new Headers();
  myHeaders.append("Authorization", `Bearer ${token}`);

  const formdata = new FormData();
  formdata.append("pipelineID", pipelineID);
  formdata.append("pipelineAutoPublishStatus", status.toString());

  const requestOptions = {
    method: "POST",
    headers: myHeaders,
    body: formdata,
    redirect: "follow"
  };

  try {
    const response = await fetch("https://api.mediafusion.ai/api/pipelines/updatePipelineStatus", requestOptions);
    const result = await response.text();
    return result;
  } catch (error) {
    console.error("Error updating pipeline status:", error);
    throw error;
  }
}

//////////////////////////////////////////////////


// export const updatePipeline = async ({ token, formData, pipelineID, toast }) => {
//   try {
//     if (!pipelineID) {
//       throw new Error("Missing pipeline ID");
//     }

//     const user = JSON.parse(localStorage.getItem("user"));
//     const userId =
//       user?._id ??
//       user?.userId ??
//       user?.id ??
//       user?.UserId ??
//       user?.ID ??
//       "";

//     if (!userId) {
//       toast.error("No valid user ID found. Please log in again.");
//       return { success: false };
//     }

//     // Ensure blogLastUpdatedDate is present
//     if (formData.pipelineType === 'BlogBase' && !formData.blogLastUpdatedDate) {
//       formData.blogLastUpdatedDate = new Date().toISOString();
//     }

//     let tagsArray = [];
//     if (Array.isArray(formData.tags)) {
//       tagsArray = formData.tags.map((t) => String(t).trim()).filter((t) => t !== "");
//     } else if (typeof formData.tags === "string") {
//       tagsArray = formData.tags
//         .split(",")
//         .map((t) => t.trim())
//         .filter((t) => t !== "");
//     }

//     let voiceModelConfig = {};
//     if (formData.selectVoice === "Custom" && formData.customVoiceModel) {
//       voiceModelConfig = formData.customVoiceModel;
//     } else {
//       const defaultVoiceModels = {
//         Male: {
//           voiceModelId: "0",
//           userId: "",
//           modelName: "Male",
//           modelKey: "maleVoice.wav",
//           modelUrl:
//             "https://api.mediafusion.ai/comfy/api/view?filename=maleVoice.wav&type=input&subfolder=",
//         },
//         Female: {
//           voiceModelId: "1",
//           userId: "",
//           modelName: "Female",
//           modelKey: "femaleVoice.wav",
//           modelUrl:
//             "https://api.mediafusion.ai/comfy/api/view?filename=femaleVoice.wav&type=input&subfolder=",
//         },
//       };
//       voiceModelConfig =
//         defaultVoiceModels[formData.selectVoice] || defaultVoiceModels["Male"];
//     }

//     // Construct full JSON payload
//     const jsonPayload = {

//       pipelineID,
//       userId,
//       pipelineType: "BlogBase",
//       pipelineName: formData.pipelineName,
//       title: formData.title || "",
//       description: formData.description || "",
//       tags: tagsArray,
//       blogContent: formData.blogContent || "",
//       blogWebsiteLink: formData.blogWebsiteLink || "",
//       blogContentCount: parseInt(formData.blogContentCount || 0),
//       contentStyle: formData.contentStyle || "",
//       contentType: formData.contentType || "",
//       contentDuration: parseInt(formData.contentDuration || 0),
//       blogLastUpdatedDate: formData.blogLastUpdatedDate,
//       productWebsiteLink: formData.productWebsiteLink || "",
//       productFeatures: formData.productFeatures || [],
//       productPrice: formData.productPrice || "",
//       productBenefits: formData.productBenefits || [],
//       productReviews: formData.productReviews || [],
//       productSpecs: formData.productSpecs || [],
//       productOptions: formData.productOptions || [],
//       productLinkPrompt: formData.productLinkPrompt || "",
//       imageGenerationAgent: formData.imageGenerationAgent || "",
//       underwritingAgent: formData.underwritingAgent || "",
//       privacyStatus: formData.privacyStatus || "private",
//       businessPage: formData.businessPage || "",
//       aspectRatio: formData.aspectRatio || "16/9",
//       scheduledStartTime: formData.scheduledStartTime || "",
//       streamKey: formData.streamKey || "",
//       broadcastId: formData.broadcastId || "",
//       platform: formData.platform || "",
//       interval: parseInt(formData.interval || 0),
//       pageId: formData.pageId || "",
//       pageAccessToken: formData.pageAccessToken || "",
//       numberOfImages: parseInt(formData.numberOfImages || 2),
//       pipelineAutoPublishStatus: "Auto Publish Disabled",
//       lastExecutionTime: Math.floor(Date.now() / 1000),
//       topBar: {
//         text: formData.topText || "",
//         textColor: formData.topTextColor || "white",
//         textSize: parseInt(formData.topTextSize || 30),
//         alignment: formData.topAlignment || "center",
//         font: formData.topFont || "",
//         icons: [],
//       },
//       middleBar: {
//         text: formData.middleText || "",
//         textColor: formData.middleTextColor || "white",
//         textSize: parseInt(formData.middleTextSize || 50),
//         alignment: formData.middleAlignment || "center",
//         font: formData.middleFont || "",
//         icons: [],
//       },
//       bottomBar: {
//         text: formData.bottomText || "",
//         textColor: formData.bottomTextColor || "white",
//         textSize: parseInt(formData.bottomTextSize || 30),
//         alignment: formData.bottomAlignment || "center",
//         font: formData.bottomFont || "",
//         icons: [],
//       },
//       customVoiceModel: voiceModelConfig,
//       mediaFilePathList: formData.mediaFilePathList || [],
//       backgroundMusic: formData.backgroundMusic || [],
//       episodeModel: formData.episodeModel || { episodesList: [] },
//     };

//     const response = await fetch("https://api.mediafusion.ai/api/pipelines/createOrUpdatePipeline", {
//       method: 'POST',
//       headers: {
//         'Authorization': `Bearer ${token}`,
//         'Content-Type': 'application/json'
//       },
//       body: JSON.stringify(jsonPayload)
//     });

//     if (response.status === 401) {
//       toast.error("Session expired. Please login again.");
//       logoutHelper();
//       return;
//     }

//     const result = await response.json();

//     if (response.ok) {
//       toast.success('Blog pipeline updated successfully');
//       return { success: true };
//     } else {
//       toast.error(result.message || 'Failed to update blog pipeline');
//       return { success: false };
//     }
//   } catch (error) {
//     toast.error(`Error updating blog pipeline: ${error.message}`);
//     console.error(error);
//     return { success: false };
//   }
// };

export const updatePipeline = async ({ token, formData, pipelineID, toast, pipelineType  }) => {
  try {
    if (!pipelineID) throw new Error("Missing pipeline ID");

    const user = JSON.parse(localStorage.getItem("user"));
    console.log("User in localStorage:", localStorage.getItem("user"));
    const userId = user?.id ?? user?.userId ?? "";

    if (!userId) {
      toast.error("No valid user ID found. Please log in again.");
      return { success: false };
    }

    // 🔹 Fetch current pipeline data from server instead of localStorage
    let existingPipeline = {};
    try {
      const response = await fetch(`https://api.mediafusion.ai/api/pipelines/getUserPipelines`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      
      if (response.ok) {
        const data = await response.json();
        const currentPipeline = data?.Pipelines?.find(p => p.pipelineID === pipelineID);
        if (currentPipeline) {
          existingPipeline = currentPipeline;
          console.log("🔹 Fetched existing pipeline from server:", existingPipeline);
          console.log("🔹 Current platformAuthModel:", existingPipeline.platformAuthModel);
        }
      }
    } catch (fetchError) {
      console.warn("Failed to fetch current pipeline data, using localStorage fallback:", fetchError);
      // Fallback to localStorage if server fetch fails
      const existingPipelineRaw = localStorage.getItem(`pipeline_${pipelineID}`);
      existingPipeline = existingPipelineRaw ? JSON.parse(existingPipelineRaw) : {};
    }

    // Normalize tags
    let tagsArray = [];
    if (Array.isArray(formData.tags)) {
      tagsArray = formData.tags.map((t) => String(t).trim()).filter((t) => t !== "");
    } else if (typeof formData.tags === "string") {
      tagsArray = formData.tags.split(",").map((t) => t.trim()).filter((t) => t !== "");
    }

    // 🔹 Normalize intervalType
    let validIntervalType = existingPipeline.intervalType || "Hours";
    if (formData.intervalType) {
      const normalized = formData.intervalType.toString().toLowerCase();
      if (normalized.includes("hour")) validIntervalType = "Hours";
      else if (normalized.includes("day")) validIntervalType = "Days";
    }

    // 🔹 Voice model
    let voiceModelConfig = {};
    if (formData.selectVoice === "Custom" && formData.customVoiceModel) {
      voiceModelConfig = formData.customVoiceModel;
    } else {
      const defaultVoiceModels = {
        Male: {
          voiceModelId: "0",
          userId: "",
          modelName: "Male",
          modelKey: "maleVoice.wav",
          modelUrl: "https://api.mediafusion.ai/comfy/api/view?filename=maleVoice.wav&type=input&subfolder=",
        },
        Female: {
          voiceModelId: "1",
          userId: "",
          modelName: "Female",
          modelKey: "femaleVoice.wav",
          modelUrl: "https://api.mediafusion.ai/comfy/api/view?filename=femaleVoice.wav&type=input&subfolder=",
        },
      };
      voiceModelConfig = defaultVoiceModels[formData.selectVoice] || existingPipeline.customVoiceModel || defaultVoiceModels["Male"];
    }

    // 🔹 Debug logging
    console.log("🔹 existingPipeline.platformAuthModel:", existingPipeline.platformAuthModel);
    console.log("🔹 formData.platformAuthModel:", formData.platformAuthModel);

    const jsonPayload = {
      ...existingPipeline, // keep everything as is
      pipelineID,
      userId,
      pipelineType: pipelineType === "product" ? "ProductBase" : 
               (pipelineType === "blog" ? "BlogBase" : existingPipeline.pipelineType),

      // Overwrite only changed fields
      pipelineName: formData.pipelineName ?? existingPipeline.pipelineName,
      title: formData.title ?? existingPipeline.title,
      description: formData.description ?? existingPipeline.description,
      tags: tagsArray.length ? tagsArray : existingPipeline.tags,
      blogContent: formData.blogContent ?? existingPipeline.blogContent,
      blogWebsiteLink: formData.blogWebsiteLink ?? existingPipeline.blogWebsiteLink,
      productWebsiteLink: formData.productWebsiteLink ?? existingPipeline.productWebsiteLink,
      blogContentCount: parseInt(formData.blogContentCount ?? existingPipeline.blogContentCount ?? 0),
      contentStyle: formData.contentStyle ?? existingPipeline.contentStyle,
      contentType: formData.contentType ?? existingPipeline.contentType,
      contentDuration: parseInt(formData.contentDuration ?? existingPipeline.contentDuration ?? 0),
      blogLastUpdatedDate: formData.blogLastUpdatedDate ?? existingPipeline.blogLastUpdatedDate,
      imageGenerationAgent: formData.imageGenerationAgent ?? existingPipeline.imageGenerationAgent,
      underwritingAgent: formData.underwritingAgent ?? existingPipeline.underwritingAgent,
      privacyStatus: formData.privacyStatus ?? existingPipeline.privacyStatus,
      aspectRatio: formData.aspectRatio ?? existingPipeline.aspectRatio ?? "16/9",
      platform: formData.platform ?? existingPipeline.platform,
      interval: parseInt(formData.interval ?? existingPipeline.interval ?? 5),
      intervalType: validIntervalType,

      isAuthorized: formData.isAuthorized !== undefined
        ? formData.isAuthorized
        : existingPipeline.isAuthorized,

      pipelineAutoPublishStatus: formData.pipelineAutoPublishStatus !== undefined
        ? formData.pipelineAutoPublishStatus
        : existingPipeline.pipelineAutoPublishStatus,

      // 🔹 PRESERVE platformAuthModel - This is the key fix
      platformAuthModel: formData.platformAuthModel || existingPipeline.platformAuthModel || {
        accessToken: "",
        refreshToken: "",
        tokenExpiry: 0
      },

      topBar: {
        ...(existingPipeline.topBar || {}),
        text: formData.topText ?? existingPipeline.topBar?.text ?? "",
        textColor: formData.topTextColor ?? existingPipeline.topBar?.textColor ?? "white",
        textSize: parseInt(formData.topTextSize ?? existingPipeline.topBar?.textSize ?? 30),
        alignment: formData.topAlignment ?? existingPipeline.topBar?.alignment ?? "center",
        font: formData.topFont ?? existingPipeline.topBar?.font ?? "",
      },
      middleBar: {
        ...(existingPipeline.middleBar || {}),
        text: formData.middleText ?? existingPipeline.middleBar?.text ?? "",
        textColor: formData.middleTextColor ?? existingPipeline.middleBar?.textColor ?? "white",
        textSize: parseInt(formData.middleTextSize ?? existingPipeline.middleBar?.textSize ?? 50),
        alignment: formData.middleAlignment ?? existingPipeline.middleBar?.alignment ?? "center",
        font: formData.middleFont ?? existingPipeline.middleBar?.font ?? "",
      },
      bottomBar: {
        ...(existingPipeline.bottomBar || {}),
        text: formData.bottomText ?? existingPipeline.bottomBar?.text ?? "",
        textColor: formData.bottomTextColor ?? existingPipeline.bottomBar?.textColor ?? "white",
        textSize: parseInt(formData.bottomTextSize ?? existingPipeline.bottomBar?.textSize ?? 30),
        alignment: formData.bottomAlignment ?? existingPipeline.bottomBar?.alignment ?? "center",
        font: formData.bottomFont ?? existingPipeline.bottomBar?.font ?? "",
      },

      customVoiceModel: voiceModelConfig,
      mediaFilePathList: formData.mediaFilePathList ?? existingPipeline.mediaFilePathList ?? [],
      backgroundMusic: formData.backgroundMusic ?? existingPipeline.backgroundMusic ?? [],
      episodeModel: formData.episodeModel ?? existingPipeline.episodeModel ?? { episodesList: [] },
      lastExecutionTime: Math.floor(Date.now() / 1000),
    };

    // 🔹 Debug final payload
    console.log("🔹 Final jsonPayload.platformAuthModel:", jsonPayload.platformAuthModel);
    console.log("🔹 Final jsonPayload.isAuthorized:", jsonPayload.isAuthorized);

    const response = await fetch(
      "https://api.mediafusion.ai/api/pipelines/createOrUpdatePipeline",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(jsonPayload),
      }
    );

    if (!response.ok) {
      const errorData = await response.json();
      throw new Error(errorData.message || `HTTP error! status: ${response.status}`);
    }

    const result = await response.json();

    // 🔹 Update localStorage with new merged data
    localStorage.setItem(`pipeline_${pipelineID}`, JSON.stringify(jsonPayload));

    toast.success("Pipeline updated successfully!");
    return { success: true, data: result };
  } catch (error) {
    console.error("Error updating pipeline:", error);
    toast.error(error.message || "Error updating pipeline");
    return { success: false, error: error.message };
  }
};


////////////////////////////////////////////////////


////////////////////////////



export const getFonts = async () => {
  try {
    const authToken = localStorage.getItem('authToken');

    if (!authToken) {
      throw new Error("Authorization token not found.");
    }

    const myHeaders = new Headers();
    myHeaders.append("Authorization", `Bearer ${authToken}`);

    const requestOptions = {
      method: "GET",
      headers: myHeaders,
      redirect: "follow",
    };

    const response = await fetch("https://api.mediafusion.ai/api/generic/getFonts",
      requestOptions
    );

    if (response.status === 401) {
      toast.error("Session expired. Please login again.");
      logoutHelper();
      return;
    }

    if (!response.ok) {
      throw new Error("Failed to fetch fonts.");
    }
    return await response.json();

  } catch (err) {
    throw new Error("Error fetching data: " + err.message);
  }
};