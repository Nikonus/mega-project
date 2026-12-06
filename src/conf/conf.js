const requiredEnv = (key) => {
  const value = import.meta.env[key];
  if (!value) {
    console.warn(`Missing environment variable: ${key}`);
    return "";
  }
  return value;
};

const conf = {
  appwriteurl: requiredEnv("VITE_APPWRITE_URL"),
  appwriteprojectid: requiredEnv("VITE_PROJECT_ID"),
  appwritedatabaseid: requiredEnv("VITE_DATABASE_ID"),
  appwriteCOLLECTIONID: requiredEnv("VITE_COLLECTION_ID"),
  appwritebucketid: requiredEnv("VITE_BUCKET_ID"),
};

export default conf;
