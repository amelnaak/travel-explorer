import { Injectable } from '@angular/core';

import {
  collection,
  addDoc,
  deleteDoc,
  doc,
  getDocs,
  query,
  where,
  serverTimestamp,
  Timestamp
} from 'firebase/firestore';

import { db } from '../firebase';

export interface Comment {
  id?: string;
  destinationId: number;
  userId: string;
  userName: string;
  comment: string;
  createdAt?: Timestamp;
}

@Injectable({
  providedIn: 'root'
})
export class CommentsService {

  // Add a new comment to Firestore
  async addComment(newComment: Omit<Comment, 'id' | 'createdAt'>) {
    const commentsCollection = collection(db, 'comments');

    return await addDoc(commentsCollection, {
      ...newComment,
      createdAt: serverTimestamp()
    });
  }

  // Get comments for one destination
  async getComments(destinationId: number): Promise<Comment[]> {
    const commentsCollection = collection(db, 'comments');

    const commentsQuery = query(
      commentsCollection,
      where('destinationId', '==', destinationId)
    );

    const result = await getDocs(commentsQuery);

    return result.docs.map(document => ({
      id: document.id,
      ...document.data()
    } as Comment));
  }

  // Delete a comment by its id
  async deleteComment(id: string) {
    await deleteDoc(doc(db, 'comments', id));
  }
}