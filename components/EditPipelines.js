import React, { useState, useEffect } from 'react';
import { toast } from 'react-hot-toast';
import { updatePipeline } from '../../Service/Service';
import { FiPlus, FiMinus, FiInfo } from 'react-icons/fi';
import PipelineFormFields from './SubPipelines/PipelineFormFields';
import ClipPipeline from './SubPipelines/ClipPipeline';
import ImagePipeline from './SubPipelines/ImagePipeline';
import LivePipeline from './SubPipelines/LivePipelines';
import { fetchPipelinesData } from '../../Service/Service';
import BlogPipeline from './SubPipelines/BlogPipeline';
import ProductPipeline from './SubPipelines/ProductPipeline';

const EditPipeline = ({ token, pipelineData, onSuccess, prefix }) => {
  // console.log("Initial pipelineData:", pipelineData); // Add this line
  console.log("Initial platform from props:", pipelineData?.platform); // Add this line
  console.log("Initial pipelineType from props:", pipelineData?.pipelineType); // Add this line

  const [platform, setPlatform] = useState(pipelineData?.platform || 'youtube');
  const [pipelineType, setPipelineType] = useState(pipelineData?.pipelineType || 'clip');

  const [formData, setFormData] = useState({
    title: '',
    pipelineName: '',
    description: '',
    businessPage: '',
    tags: '',
    privacyStatus: 'private',
    platform: '',
    interval: '5',
    intervalType: 'Hours',
    aspectRatio: '16/9',
    pageId: '',
    scheduledStartTime: '',
    // Image pipeline specific fields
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
    // File fields
    topBarIcons: null,
    middleBarIcons: null,
    bottomBarIcons: null,
    mediaFilePathList: [],

    blogWebsiteLink: '',
    blogLastUpdatedDate: pipelineData.blogLastUpdatedDate,
    blogContent: '',
    contentStyle: 'Realistic',
    blogContentCount: '',
    contentType: 'Image',
    contentDuration: 2,
    imageGenerationAgent: 'Gemini',
    isManual: false,

    productWebsiteLink: "",
    productFeatures: "",
    productPrice: "",
    productBenefits: "",
    productReviews: "",
    productSpecs: "",

    episodeModel: {
      episodesList: [
        {
          episodeNumber: 1,
          videos: [],
          backgroundMusic: null,
          narrativeAudio: null,
          clipLength: '5',
          totalDuration: '20',
        }
      ]
    }
  });

  const [fileErrors, setFileErrors] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');
  const [selectedFileIndex, setSelectedFileIndex] = useState(null);

  const initialMode = formData[`${prefix}Text`] ? 'text' :
    formData[`${prefix}BarIcons`] ? 'image' : 'text';

  const [mode, setMode] = useState('void');


  useEffect(() => {
    if (pipelineData) {
      setPlatform(pipelineData.platform);
      setPipelineType(pipelineData.pipelineType);
    }
  }, [pipelineData]);


  useEffect(() => {
    if (pipelineData) {
      setPlatform(pipelineData.platform || 'instagram');
      setPipelineType(pipelineData.pipelineType || 'image');

      setFormData({
        title: pipelineData.title || '',
        pipelineName: pipelineData.pipelineName || '',
        productWebsiteLink: pipelineData.productWebsiteLink || "",
        description: pipelineData.description || '',
        privacyStatus: pipelineData.privacyStatus || 'private',
        pageId: pipelineData.pageId || '',
        tags: pipelineData.tags || '',
        interval: pipelineData.interval || '5',
        aspectRatio: pipelineData.aspectRatio || '16/9',
        scheduledStartTime: pipelineData.scheduledStartTime || '',
        platform: pipelineData.platform || '',
        underwritingAgent: pipelineData.underwritingAgent || '',
        blogLastUpdatedDate: pipelineData.blogLastUpdatedDate || '',
        // Image pipeline specific fields
        topText: pipelineData.topBar.text,
        topTextColor: pipelineData.topBar.textColor,
        topTextSize: pipelineData.topBar.textSize,
        topFont: pipelineData.topBar.font,
        topAlignment: pipelineData.topBar.alignment,

        middleText: pipelineData.middleBar.text,
        middleTextColor: pipelineData.middleBar.textColor,
        middleTextSize: pipelineData.middleBar.textSize,
        middleAlignment: pipelineData.middleBar.alignment,
        middleFont: pipelineData.middleBar.font,
        bottomText: pipelineData.bottomBar.text,
        bottomTextColor: pipelineData.bottomBar.textColor,
        bottomTextSize: pipelineData.bottomBar.textSize,
        bottomFont: pipelineData.bottomBar.font,
        bottomAlignment: pipelineData.bottomBar.alignment,

        numberOfImages: pipelineData.numberOfImages || '2',
        // File fields
        topBarIcons: pipelineData.topBar.icons || [],
        middleBarIcons: pipelineData.middleBar.icons || [],
        bottomBarIcons: pipelineData.bottomBar.icons || [],
        mediaFilePathList: pipelineData.mediaFilePathList || [],

        episodeModel: {
          episodesList: (pipelineData.episodeModel?.episodesList || []).map((ep, index) => ({
            episodeNumber: ep.episodeNumber || index + 1,
            videos: ep.videos || [],
            backgroundMusic: ep.backgroundMusic || null,
            narrativeAudio: ep.narrativeAudio || null,
            clipLength: ep.clipLength || '5',
            totalDuration: ep.totalDuration || '20'
          }))
        },
        blogWebsiteLink: pipelineData.blogWebsiteLink || '',
        blogContent: pipelineData.blogContent || '',
        blogContentCount: pipelineData.blogContentCount || '',
        contentDuration: pipelineData.contentDuration !== undefined ? pipelineData.contentDuration : '',
        contentStyle: pipelineData.contentStyle || 'Realistic',
        contentType: pipelineData.contentType || 'Image',
        imageGenerationAgent: pipelineData.imageGenerationAgent || 'Gemini',
        isManual: pipelineData.isManual || false,

      });

      const hasTextInBars =
        !!pipelineData.topBar?.text ||
        !!pipelineData.middleBar?.text ||
        !!pipelineData.bottomBar?.text;

      const hasIconsInBars =
        (pipelineData.topBar?.icons?.length || 0) > 0 ||
        (pipelineData.middleBar?.icons?.length || 0) > 0 ||
        (pipelineData.bottomBar?.icons?.length || 0) > 0;

      if (hasTextInBars) {
        setMode('text');
      } else if (hasIconsInBars) {
        setMode('image');
      } else {
        setMode('void');
      }
    }
  }, [pipelineData]);


  const handlePlatformChange = (e) => {
    const selectedPlatform = e.target.value;
    setPlatform(selectedPlatform);
    setSubmitMessage('');
  };

  const handlePipelineTypeChange = (e) => {
    setPipelineType(e.target.value);
    setSubmitMessage('');
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const getAvailablePipelineTypes = () => {
    const types = [
      { value: 'clip', label: 'Clip Generation' },
      { value: 'image', label: 'Image Generation' },
      { value: 'blog', label: 'Blog Based' },
      { value: 'product', label: 'Product Based' }
    ];

    if (platform === 'Youtube') {
      types.push({ value: 'live', label: 'Live Stream' });
    }

    return types;
  };

  const handleEpisodeFileChange = (stageIndex, field, fileIndex, e) => {
    const file = e.target.files[0];
    if (!file) return;

    const errors = [];
    if (
      !file.type.startsWith('image/') &&
      !file.type.startsWith('video/') &&
      !file.type.startsWith('audio/')
    ) {
      errors.push(`${file.name}: Invalid file type (only images/videos/audio)`);
    }
    if (file.size > 30 * 1024 * 1024) {
      errors.push(`${file.name}: File exceeds 30MB limit`);
    }

    setFileErrors(errors);

    if (errors.length === 0) {
      setFormData(prev => {
        const updatedEpisodes = [...prev.episodeModel.episodesList];

        if (field === 'videos') {
          if (!Array.isArray(updatedEpisodes[stageIndex].videos)) {
            updatedEpisodes[stageIndex].videos = [];
          }
          if (fileIndex !== null) {
            updatedEpisodes[stageIndex].videos[fileIndex] = file;
          } else {
            updatedEpisodes[stageIndex].videos.push(file);
          }
        } else {
          updatedEpisodes[stageIndex][field] = file;
        }

        return {
          ...prev,
          episodeModel: {
            ...prev.episodeModel,
            episodesList: updatedEpisodes
          }
        };
      });
    }

    e.target.value = '';
  };

  const removeEpisodeFile = (stageIndex, field, fileIndex = null) => {
    setFormData(prev => {
      const updatedEpisodes = [...prev.episodeModel.episodesList];

      if (field === 'videos' && fileIndex !== null) {
        updatedEpisodes[stageIndex].videos.splice(fileIndex, 1);
      } else {
        updatedEpisodes[stageIndex][field] = null;
      }

      return {
        ...prev,
        episodeModel: {
          ...prev.episodeModel,
          episodesList: updatedEpisodes
        }
      };
    });
  };

  const addNewEpisode = () => {
    setFormData(prev => ({
      ...prev,
      episodeModel: {
        ...prev.episodeModel,
        episodesList: [
          ...prev.episodeModel.episodesList,
          {
            episodeNumber: prev.episodeModel.episodesList.length + 1,
            videos: [],
            backgroundMusic: null,
            narrativeAudio: null,
            clipLength: '5',
            totalDuration: '20',
          }
        ]
      }
    }));
  };

  const removeEpisode = (episodeIndex) => {
    setFormData(prev => ({
      ...prev,
      episodeModel: {
        ...prev.episodeModel,
        episodesList: prev.episodeModel.episodesList.filter((_, index) => index !== episodeIndex)
      }
    }));
  };

  const addVideoInput = (episodeIndex) => {
    setFormData(prev => {
      const updatedEpisodes = prev.episodeModel.episodesList.map((episode, idx) => {
        if (idx === episodeIndex) {
          return {
            ...episode,
            videos: [...(episode.videos || []), null]
          };
        }
        return episode;
      });

      return {
        ...prev,
        episodeModel: {
          ...prev.episodeModel,
          episodesList: updatedEpisodes
        }
      };
    });
  };

  const removeVideoInput = (episodeIndex, videoIndex) => {
    setFormData(prev => {
      const updatedEpisodes = prev.episodeModel.episodesList.map((episode, idx) => {
        if (idx === episodeIndex) {
          return {
            ...episode,
            videos: episode.videos.filter((_, idx2) => idx2 !== videoIndex),
          };
        }
        return episode;
      });

      return {
        ...prev,
        episodeModel: {
          ...prev.episodeModel,
          episodesList: updatedEpisodes,
        },
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // 🔹 Get the latest pipeline data from server to ensure we have current platformAuthModel
      const latestPipelineResponse = await fetch(`https://api.mediafusion.ai/api/pipelines/getUserPipelines`, {
        headers: { 'Authorization': `Bearer ${token}` },
      });
      
      let currentPlatformAuthModel = pipelineData.platformAuthModel;
      if (latestPipelineResponse.ok) {
        const latestData = await latestPipelineResponse.json();
        const latestPipeline = latestData?.Pipelines?.find(p => p.pipelineID === pipelineData.pipelineID);
        if (latestPipeline?.platformAuthModel) {
          currentPlatformAuthModel = latestPipeline.platformAuthModel;
          console.log("🔹 Using latest platformAuthModel from server:", currentPlatformAuthModel);
        }
      }

      // Preserve the authorization and status fields AND platformAuthModel
      const updatedFormData = {
        ...formData,
        productWebsiteLink: formData.productWebsiteLink ?? pipelineData.productWebsiteLink ?? "",
        isAuthorized: pipelineData.isAuthorized, // Preserve authorization
        pipelineAutoPublishStatus: pipelineData.pipelineAutoPublishStatus, // Preserve status
        platformAuthModel: currentPlatformAuthModel // 🔹 PRESERVE latest platformAuthModel
      };

      const result = await updatePipeline({
        token,
        formData: updatedFormData, // Use the updated form data
        pipelineID: pipelineData.pipelineID,
        toast,
        pipelineType: pipelineType
      });

      if (result.success) {
        const refreshedPipelines = await fetchPipelinesData();
        onSuccess(refreshedPipelines);
      }
    } catch (error) {
      toast.error(`Error updating pipeline: ${error.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };


  const removeMediaFile = (index) => {
    setFormData(prev => {
      const updatedFiles = [...prev.mediaFilePathList];
      updatedFiles.splice(index, 1);
      return { ...prev, mediaFilePathList: updatedFiles };
    });
  };

  const handleMediaFilesChange = (e) => {
    const selectedFiles = Array.from(e.target.files);

    // Validate files
    const errors = [];
    selectedFiles.forEach(file => {
      if (!file.type.startsWith('image/')) {
        errors.push(`${file.name}: Invalid file type (only images allowed)`);
      }
      if (file.size > 30 * 1024 * 1024) {
        errors.push(`${file.name}: File exceeds 30MB limit`);
      }
    });

    setFileErrors(errors);

    if (errors.length === 0) {
      setFormData(prev => ({
        ...prev,
        mediaFilePathList: [...prev.mediaFilePathList, ...selectedFiles]
      }));
    }

    e.target.value = '';
  };

  const handleFileChange = (field, e) => {
    const file = e.target.files[0];
    if (!file) return;

    const errors = [];
    if (!file.type.startsWith('image/')) {
      errors.push(`${file.name}: Only image files are allowed`);
    }
    if (file.size > 30 * 1024 * 1024) {
      errors.push(`${file.name}: File exceeds 30MB limit`);
    }

    setFileErrors(errors);

    if (errors.length === 0) {
      setFormData(prev => ({ ...prev, [field]: file }));
    }

    e.target.value = '';
  };

  const removeFile = (field) => {
    setFormData(prev => ({ ...prev, [field]: null }));
  };


  const renderStageFileInput = (stageIndex, field, label, accept, fileIndex = null) => {
    const file = fileIndex !== null
      ? formData.episodeModel.episodesList[stageIndex][field][fileIndex]
      : formData.episodeModel.episodesList[stageIndex][field];

    const inputName = fileIndex !== null
      ? `stage_${stageIndex}_${field}_${fileIndex}`
      : `stage_${stageIndex}_${field}`;

    // Safe handling of file information
    const getFileInfo = (file) => {
      if (!file) return { name: '', type: '', size: 0 };

      // Handle both File objects and string URLs
      if (typeof file === 'string') {
        return {
          name: file.split('/').pop() || 'Unknown file',
          type: file.split('.').pop() || '',
          size: 0
        };
      }

      return {
        name: file.name || 'Unknown file',
        type: file.type?.split('/')[1]?.toUpperCase() || '',
        size: file.size ? Math.round(file.size / 1024 / 1024) : 0
      };
    };

    const fileInfo = getFileInfo(file);

    return (
      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
        {file ? (
          <div className="flex items-center justify-between p-2 border text-gray-700 border-gray-300 rounded-md bg-gray-50">
            <div className="truncate text-gray-700 flex-1 text-sm">
              {fileInfo.name} {fileInfo.type && `(${fileInfo.type}${fileInfo.size ? `, ${fileInfo.size}MB` : ''})`}
            </div>
            <button
              type="button"
              onClick={() => removeEpisodeFile(stageIndex, 'videos', fileIndex)}
              className="ml-2 text-red-600 hover:text-red-800"
            >
              <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="flex items-center">
            <label className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
              <span>Select File</span>
              <input
                type="file"
                name={inputName}
                accept={accept}
                onChange={(e) => handleEpisodeFileChange(stageIndex, field, fileIndex, e)}
                className="sr-only"
              />
            </label>
          </div>
        )}
      </div>
    );
  };

  const renderFileInput = (field, label, accept) => {
    const fileUploaded = !!formData[field];

    return (
      <div className="space-y-2">
        <label className="block text-xs font-medium text-gray-500">{label}</label>

        {/* Upload Button */}
        <div className="flex items-center space-x-2">
          <label className="cursor-pointer flex items-center justify-center w-20 bg-white p-2 border border-gray-300 rounded-md shadow-sm hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            <FiPlus className="h-5 w-5 text-blue-600" />
            <input
              type="file"
              name={field}
              accept={accept}
              onChange={(e) => handleFileChange(field, e)}
              className="sr-only"
            />
          </label>
        </div>
      </div>
    );
  };

  const renderMediaFilesSection = () => {
    return (
      <div className="space-y-4">
        <label className="block text-sm font-medium text-gray-700">
          Media Files (Images)
        </label>

        <div className="flex items-center">
          <label className="cursor-pointer bg-white py-2 px-3 border border-gray-300 rounded-md shadow-sm text-sm leading-4 font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            <span>Add Media Files</span>
            <input
              type="file"
              name="mediaFiles"
              accept="image/*"
              onChange={handleMediaFilesChange}
              multiple
              className="sr-only"
            />
          </label>
          <span className="ml-2 text-sm text-gray-500">
            {formData.mediaFilePathList.length} file{formData.mediaFilePathList.length !== 1 ? 's' : ''} selected
          </span>
        </div>

        <div className="flex gap-4">
          <div className="w-7/12 border border-gray-300 rounded-md bg-gray-50 h-64 overflow-y-auto p-2">
            {formData.mediaFilePathList.length > 0 ? (
              <div className="space-y-2">
                {formData.mediaFilePathList.map((file, index) => (
                  <div
                    key={`${file.name || file}-${index}`} // Using file.name or fallback to the file URL
                    onClick={() => setSelectedFileIndex(index)}
                    className={`relative cursor-pointer p-2 rounded-md text-xs ${selectedFileIndex === index ? 'bg-blue-100' : 'border-transparent'}`}
                  >
                    <div className="text-gray-700 font-medium truncate">
                      {/* If it's a File, show the name. If it's a URL, extract the file name from the URL */}
                      {file.name || (typeof file === 'string' ? file.split('/').pop() : 'Unnamed')}
                    </div>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        removeMediaFile(index);
                        if (selectedFileIndex === index) {
                          setSelectedFileIndex(null);
                        } else if (selectedFileIndex > index) {
                          setSelectedFileIndex(selectedFileIndex - 1);
                        }
                      }}
                      className="absolute top-1 right-0 text-red-500 rounded-full w-4 h-4 flex items-center justify-center text-xs cursor-pointer"
                    >
                      ×
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center text-gray-400 text-sm h-full">
                <svg className="h-10 w-10 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <p>No media files added yet</p>
              </div>
            )}
          </div>


          <div className="w-5/12 border border-gray-300 rounded-md bg-gray-50 h-64 flex items-center justify-center overflow-hidden">
            {selectedFileIndex !== null ? (
              <img
                src={
                  typeof formData.mediaFilePathList[selectedFileIndex] === 'string'
                    ? formData.mediaFilePathList[selectedFileIndex] // If it's a URL (string), use it directly
                    : URL.createObjectURL(formData.mediaFilePathList[selectedFileIndex]) // If it's a File object, use createObjectURL
                }
                alt={formData.mediaFilePathList[selectedFileIndex].name || 'No name'}
                className="max-h-full max-w-full object-contain"
              />
            ) : (
              <div className="text-center text-gray-400 text-sm">
                {formData.mediaFilePathList.length > 0
                  ? "Select an image to preview"
                  : "No images to preview"}
              </div>
            )}
          </div>
        </div>
      </div>
    );
  };

  const handleEpisodeInputChange = (episodeIndex, field, value) => {
    setFormData(prev => {
      const updatedEpisodes = [...prev.episodeModel.episodesList];
      updatedEpisodes[episodeIndex][field] = value;
      return {
        ...prev,
        episodeModel: {
          ...prev.episodeModel,
          episodesList: updatedEpisodes
        }
      };
    });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-lg">
      <h1 className="text-3xl font-bold text-gray-800 mb-6 text-center bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600">
        Edit Media Pipeline
      </h1>

      {!token && (
        <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md border border-red-200 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
          Warning: No authentication token found. Please login.
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="space-y-2">
          <label htmlFor="platform" className="block text-sm font-medium text-gray-700">
            Select Platform
            <span className="relative inline-block ml-2 group">
              <FiInfo className="text-blue-500 cursor-pointer" />
              <div className="absolute left-0 hidden group-hover:block mt-1 bg-gray-800 text-white text-xs rounded py-1 px-2 w-30 z-10">
                select your platform where you want to post your image/video
              </div>
            </span>
          </label>
          <div className="relative">
            <select
              id="platform"
              value={platform}
              disabled
              onChange={handlePlatformChange}
              className="block appearance-none w-full bg-white border border-gray-300 text-gray-700 text-gray-700 py-2 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="Youtube">YouTube</option>
              <option value="LinkedIn">LinkedIn</option>
              <option value="Facebook">Facebook</option>
              {/* <option value="instagram">Instagram</option> */}
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
              </svg>
            </div>
          </div>
        </div>

        {platform !== 'Instagram' && (
          <div className="space-y-2">
            <label htmlFor="pipelineType" className="block text-sm font-medium text-gray-700">
              Pipeline Type

              <span className="relative inline-block ml-2 group">
                <FiInfo className="text-blue-500 cursor-pointer" />
                <div className="absolute left-0 hidden group-hover:block mt-1 bg-gray-800 text-white text-xs rounded py-1 px-2 w-30 z-10">
                  select your pipeline type
                </div>
              </span>
            </label>
            <div className="relative">
              <select
                id="pipelineType"
                value={pipelineType}
                disabled
                onChange={handlePipelineTypeChange}
                className="block appearance-none w-full bg-white border border-gray-300 text-gray-700  py-2 px-4 pr-8 rounded-lg leading-tight focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                {getAvailablePipelineTypes().map((type) => (
                  <option key={type.value} value={type.value}>
                    {type.label}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                  <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                </svg>
              </div>
            </div>
          </div>
        )}
      </div>

      {platform === 'Instagram' ? (
        <div className="p-6 bg-yellow-50 border border-yellow-200 rounded-lg text-center">
          <div className="text-yellow-700 flex flex-col items-center">
            <svg className="w-12 h-12 mb-3 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h3 className="text-xl font-semibold mb-2">Instagram Integration</h3>
            <p className="text-yellow-600">We're currently working on Instagram support!</p>
            <p className="text-yellow-600">This feature will be available soon.</p>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <PipelineFormFields
            platform={platform}
            formData={formData}
            handleInputChange={handleInputChange}
          />

          {pipelineType === 'clip' && (
            <ClipPipeline
              formData={formData}
              handleInputChange={handleInputChange}
              handleEpisodeFileChange={handleEpisodeFileChange}
              removeEpisodeFile={removeEpisodeFile}
              addNewEpisode={addNewEpisode}
              removeEpisode={removeEpisode}
              addVideoInput={addVideoInput}
              removeVideoInput={removeVideoInput}
              renderStageFileInput={renderStageFileInput}
              handleEpisodeInputChange={handleEpisodeInputChange}
            />
          )}

          {pipelineType === 'image' && (
            <ImagePipeline
              formData={formData}
              setFormData={setFormData}
              mode={mode}
              setMode={setMode}
              handleInputChange={(e) => setFormData({ ...formData, [e.target.name]: e.target.value })}
              handleFileChange={handleFileChange}
              removeFile={removeFile}
              renderFileInput={renderFileInput}
              renderMediaFilesSection={renderMediaFilesSection}
            />
          )}

          {pipelineType === 'live' && (
            <LivePipeline
              formData={formData}
              handleInputChange={handleInputChange}
              handleMediaFilesChange={handleMediaFilesChange}
              removeMediaFile={removeMediaFile}
            />
          )}

          {pipelineType === 'blog' && (
            <BlogPipeline
              formData={formData}
              setFormData={setFormData}
              handleInputChange={handleInputChange}
              handleMediaFilesChange={handleMediaFilesChange}
              removeMediaFile={removeMediaFile}
            />
          )}
          {pipelineType === 'product' && (
            <ProductPipeline
              formData={formData}
              setFormData={setFormData}
              handleInputChange={handleInputChange}
              handleMediaFilesChange={handleMediaFilesChange}
              removeMediaFile={removeMediaFile}
            />
          )}

          {fileErrors.length > 0 && (
            <div className="mt-2 text-sm text-red-600">
              {fileErrors.map((error, index) => (
                <div key={index}>⚠️ {error}</div>
              ))}
            </div>
          )}

          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting || !token}
              className={`w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all ${isSubmitting || !token ? 'opacity-70 cursor-not-allowed' : ''
                }`}
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Processing...
                </>
              ) : (
                <>
                  <svg className="-ml-1 mr-3 h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                  Submit
                </>
              )}
            </button>
          </div>

          {submitMessage && (
            <div className={`mt-4 p-3 rounded-md flex items-start ${submitMessage.isError ? 'bg-red-100 text-red-700 border border-red-200' : 'bg-green-100 text-green-700 border border-green-200'
              }`}>
              <svg className={`flex-shrink-0 h-5 w-5 mr-2 ${submitMessage.isError ? 'text-red-500' : 'text-green-500'
                }`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {submitMessage.isError ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                )}
              </svg>
              <div>{submitMessage.text}</div>
            </div>
          )}
        </form>
      )}
    </div>
  );
};

export default EditPipeline;