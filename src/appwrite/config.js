import { Client, Databases, ID, Query, Storage } from "appwrite";
import conf from "../conf/conf";

class AppwriteService {
  client = new Client();
  databases;
  storage;

  constructor() {
    this.client
      .setEndpoint(conf.appwriteurl)
      .setProject(conf.appwriteprojectid);

    this.databases = new Databases(this.client);
    this.storage = new Storage(this.client);
  }

  async createPost({ title, slug, content, featuredImage, status, userId }) {
    try {
      return await this.databases.createDocument(
        conf.appwritedatabaseid,
        conf.appwriteCOLLECTIONID,
        slug || ID.unique(),
        { title, content, featuredImage, status, userId }
      );
    } catch (error) {
      console.error("Appwrite createPost:", error);
      return null;
    }
  }

  async updatePost(documentId, { title, content, featuredImage, status }) {
    try {
      return await this.databases.updateDocument(
        conf.appwritedatabaseid,
        conf.appwriteCOLLECTIONID,
        documentId,
        { title, content, featuredImage, status }
      );
    } catch (error) {
      console.error("Appwrite updatePost:", error);
      return null;
    }
  }

  async deletePost(documentId) {
    try {
      await this.databases.deleteDocument(
        conf.appwritedatabaseid,
        conf.appwriteCOLLECTIONID,
        documentId
      );
      return true;
    } catch (error) {
      console.error("Appwrite deletePost:", error);
      return false;
    }
  }

  async getPost(documentId) {
    try {
      return await this.databases.getDocument(
        conf.appwritedatabaseid,
        conf.appwriteCOLLECTIONID,
        documentId
      );
    } catch (error) {
      console.error("Appwrite getPost:", error);
      return null;
    }
  }

  async getPosts(queries = [Query.equal("status", "active")]) {
    try {
      return await this.databases.listDocuments(
        conf.appwritedatabaseid,
        conf.appwriteCOLLECTIONID,
        queries
      );
    } catch (error) {
      console.error("Appwrite getPosts:", error);
      return null;
    }
  }

  async uploadFile(file) {
    if (!file) return null;
    try {
      return await this.storage.createFile(conf.appwritebucketid, ID.unique(), file);
    } catch (error) {
      console.error("Appwrite uploadFile:", error);
      return null;
    }
  }

  async deleteFile(fileId) {
    if (!fileId) return false;
    try {
      await this.storage.deleteFile(conf.appwritebucketid, fileId);
      return true;
    } catch (error) {
      console.error("Appwrite deleteFile:", error);
      return false;
    }
  }

  getFilePreview(fileId) {
    if (!fileId) return "";
    return this.storage.getFilePreview(conf.appwritebucketid, fileId);
  }
}

const appwriteService = new AppwriteService();
export default appwriteService;
