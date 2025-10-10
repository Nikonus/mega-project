import conf from "../conf/conf";
import { Client, ID, Databases, Storage, Query } from "appwrite";

export class Service {
  client = new Client();
  databases;
  bucket;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteurl)
      .setEndpoint(conf.appwriteprojectid);
    this.databases = new Databases(this.client);
    this.bucket = new bucket(this.client);
  }

  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      return await this.databases.createDocument(
        conf.appwriteCOLLECTIONID,
        conf.appwritedatabaseid,
        slug,
        {
          title,
          content,
          featuredImage,
          status,
          userId,
        }
      );
    } catch (error) {
      console.log("Appwrite serive:: creatpost::error", error);
    }
  }

  async updatePost(slug, { title, content, featuredImage, status }) {
    try {
      return 
        await this.databases.
        updateDocument(
          conf.appwriteCOLLECTIONID,
          conf.appwritedatabaseid,
          slug,
          {
            title,
            content,
            featuredImage,
            status
          }
        
      );
    } catch (error) {
      console.log("appwrite servie:: updatePost::", error);
    }
  }
  async deletePost(slug){
    try {
        await this.databases.deleteDocument(
            conf.appwriteCOLLECTIONID,
            conf.appwriteCOLLECTIONID,
            sluf,
            {
            title,
            content,
            featuredImage,
            status
            }
   
        )
        return true
    } catch (error) {
        console.log('Appwrite service:: deletePost::',error);
        return false
        
    }
  }
  async getPost(slug){
    try {

        return await this.databases.getDocument(
            conf.appwriteCOLLECTIONID,
            conf.appwriteprojectid,
            slug,
            
        )
        
    } catch (error) {
       console.log('Appwrite service:: getPost ::', error) 
       return false
    }
  }


    async listOfPost(queries =[Query.equal("status", "active")]){
    try {

        return await this.databases.listDocument(
            conf.appwriteCOLLECTIONID,
            conf.appwriteprojectid,
            queries
            
        )
        
    } catch (error) {
       console.log('Appwrite service:: getPost ::', error) 
       return false
    }
  }



//   file upload services 

async uploadingFile(file){
     try {
        return await this.bucket.createFile(
            conf.appwritebucketid,
            ID.unique(),
            file
        )
        return true
    } catch (error) {
        console.log("Appwrite service :: deleteFile::" , error)
        return false
    }

}


async deleteFile(fileID){
   try {
    await this.bucket.deleteFile(
        conf.appwritebucketid,
        fileID
    )
    return true 
    
   } catch (error) {
    console.log("Appwrite services :: deleteFile", error)
   }
   return false
}

getFilePreview(fileID){
    return this.bucket.getFilePreview(
        conf.appwritebucketid,
        fileID
    )
}
}

Service.Client = new Client();
export default Service;
