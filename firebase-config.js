// =====================================================================
//  Firebase Configuration
// =====================================================================

import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.0/firebase-app.js";
import { 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-auth.js";
import { 
  getFirestore, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc,
  collection, 
  query, 
  where, 
  getDocs,
  addDoc,
  deleteDoc,
  orderBy,
  onSnapshot,
  serverTimestamp,
  Timestamp
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-firestore.js";
import { 
  getStorage, 
  ref, 
  uploadBytes, 
  getDownloadURL,
  deleteObject
} from "https://www.gstatic.com/firebasejs/10.12.0/firebase-storage.js";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCIYnEpn5KieNUHN5hWgPiQdhK_Dz4_sj8",
  authDomain: "campushr-4cb27.firebaseapp.com",
  projectId: "campushr-4cb27",
  storageBucket: "campushr-4cb27.firebasestorage.app",
  messagingSenderId: "1098104489018",
  appId: "1:1098104489018:web:9d00ff363b9c3faaf1e103",
  measurementId: "G-QWD27HSHRF"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);

console.log('[Firebase] Initialized successfully');

// =====================================================================
//  Authentication Functions
// =====================================================================

/**
 * Sign in user with email and password
 * @param {string} email 
 * @param {string} password 
 * @returns {Promise<{success: boolean, user?: object, error?: string}>}
 */
export async function loginUser(email, password) {
  console.log('[Firebase] Attempting login for:', email);
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    console.log('[Firebase] Login successful:', user.uid);
    
    // Get user data from Firestore (gracefully fallback if not found)
    const userData = await getUserData(user.uid);
    console.log('[Firebase] User data retrieved:', userData);
    return { 
      success: true, 
      user: {
        uid: user.uid,
        email: user.email,
        ...(userData || {})
      }
    };
  } catch (error) {
    console.error('[Firebase] Login error:', error.code, error.message);
    let errorMessage = '';
    switch (error.code) {
      case 'auth/user-not-found':
        errorMessage = 'البريد الإلكتروني غير مسجل';
        break;
      case 'auth/wrong-password':
        errorMessage = 'كلمة المرور غير صحيحة';
        break;
      case 'auth/invalid-email':
        errorMessage = 'البريد الإلكتروني غير صالح';
        break;
      case 'auth/too-many-requests':
        errorMessage = 'تم تجاوز عدد المحاولات، حاول لاحقاً';
        break;
      case 'auth/invalid-credential':
        errorMessage = 'البريد الإلكتروني أو كلمة المرور غير صحيحة';
        break;
      default:
        errorMessage = 'حدث خطأ في تسجيل الدخول: ' + error.message;
    }
    return { success: false, error: error.code, errorMessage };
  }
}

/**
 * Sign out current user
 */
export async function logoutUser() {
  console.log('[Firebase] Logging out user');
  try {
    await signOut(auth);
    console.log('[Firebase] Logout successful');
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Logout error:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get current authenticated user
 */
export function getCurrentUser() {
  return auth.currentUser;
}

/**
 * Listen to auth state changes
 * @param {Function} callback 
 */
export function onAuthChange(callback) {
  return onAuthStateChanged(auth, callback);
}

// =====================================================================
//  Firestore User Functions
// =====================================================================

/**
 * Get user data from Firestore
 * @param {string} uid 
 */
export async function getUserData(uid) {
  console.log('[Firebase] Getting user data for:', uid);
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return userDoc.data();
    }
    return null;
  } catch (error) {
    console.error('[Firebase] Error getting user data:', error);
    return null;
  }
}

/**
 * Update user data in Firestore
 * @param {string} uid 
 * @param {object} data 
 */
export async function updateUserData(uid, data) {
  console.log('[Firebase] Updating user data:', uid, data);
  try {
    await updateDoc(doc(db, 'users', uid), {
      ...data,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error updating user data:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Create new user in Firestore
 * @param {string} uid 
 * @param {object} userData 
 */
export async function createUserData(uid, userData) {
  console.log('[Firebase] Creating user data:', uid);
  try {
    await setDoc(doc(db, 'users', uid), {
      ...userData,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error creating user data:', error);
    return { success: false, error: error.message };
  }
}

// =====================================================================
//  Requests Functions
// =====================================================================

/**
 * Add a new request
 */
export async function addRequest(requestData) {
  console.log('[Firebase] Adding request:', requestData);
  try {
    const docRef = await addDoc(collection(db, 'requests'), {
      ...requestData,
      status: 'pending',
      createdAt: serverTimestamp()
    });
    console.log('[Firebase] Request added with ID:', docRef.id);
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('[Firebase] Error adding request:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get requests for a user
 */
export async function getUserRequests(userId) {
  console.log('[Firebase] Getting requests for user:', userId);
  try {
    const q = query(
      collection(db, 'requests'), 
      where('userId', '==', userId)
    );
    const snapshot = await getDocs(q);
    const requests = [];
    snapshot.forEach(doc => {
      requests.push({ id: doc.id, ...doc.data() });
    });
    // Sort client-side to avoid needing composite index
    requests.sort((a, b) => {
      const ta = a.createdAt?.seconds || 0;
      const tb = b.createdAt?.seconds || 0;
      return tb - ta;
    });
    return requests;
  } catch (error) {
    console.error('[Firebase] Error getting user requests:', error);
    return [];
  }
}

/**
 * Get all requests (for admin)
 */
export async function getAllRequests(filterService = null) {
  console.log('[Firebase] Getting all requests, filter:', filterService);
  try {
    let q;
    if (filterService && filterService !== 'all') {
      q = query(
        collection(db, 'requests'),
        where('userService', '==', filterService)
      );
    } else {
      q = query(collection(db, 'requests'));
    }
    const snapshot = await getDocs(q);
    const requests = [];
    snapshot.forEach(doc => {
      requests.push({ id: doc.id, ...doc.data() });
    });
    requests.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    return requests;
  } catch (error) {
    console.error('[Firebase] Error getting all requests:', error);
    return [];
  }
}

/**
 * Update request status
 */
export async function updateRequestStatus(requestId, status, processedBy = null) {
  console.log('[Firebase] Updating request status:', requestId, status);
  try {
    const updateData = { status, processedAt: serverTimestamp() };
    if (processedBy) {
      updateData.processedByName = processedBy.name || '';
      updateData.processedByPosition = processedBy.position || '';
      updateData.processedByUid = processedBy.uid || '';
    }
    await updateDoc(doc(db, 'requests', requestId), updateData);
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error updating request:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Archive a request
 */
export async function archiveRequest(requestId, archivedBy = null) {
  console.log('[Firebase] Archiving request:', requestId);
  try {
    const requestDoc = await getDoc(doc(db, 'requests', requestId));
    if (!requestDoc.exists()) {
      return { success: false, error: 'Request not found' };
    }
    const reqData = requestDoc.data();
    await addDoc(collection(db, 'archive'), {
      ...reqData,
      originalId: requestId,
      archivedAt: serverTimestamp(),
      ...(archivedBy ? {
        archivedByName: archivedBy.name || '',
        archivedByPosition: archivedBy.position || '',
        archivedByService: archivedBy.service || '',
        archivedByUid: archivedBy.uid || ''
      } : {})
    });
    await deleteDoc(doc(db, 'requests', requestId));
    // Write audit log
    if (archivedBy) {
      await addAuditLog('archive_request', {
        requestId,
        requestTitle: reqData.title || '',
        targetUser: reqData.userName || '',
        targetService: reqData.userService || ''
      }, archivedBy).catch(() => {});
    }
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error archiving request:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Write an audit log entry to operationLog collection
 */
export async function addAuditLog(action, details = {}, operator = null) {
  try {
    await addDoc(collection(db, 'operationLog'), {
      action,
      ...details,
      operatorName: operator?.name || '',
      operatorPosition: operator?.position || '',
      operatorService: operator?.service || '',
      operatorUid: operator?.uid || '',
      timestamp: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error writing audit log:', error);
    return { success: false };
  }
}

/**
 * Get audit log entries (admin only)
 */
export async function getAuditLog(filterService = null, limitN = 100) {
  try {
    let q = query(collection(db, 'operationLog'), orderBy('timestamp', 'desc'));
    const snapshot = await getDocs(q);
    const items = [];
    snapshot.forEach(d => items.push({ id: d.id, ...d.data() }));
    if (filterService && filterService !== 'all') {
      return items.filter(i => i.targetService === filterService || i.operatorService === filterService).slice(0, limitN);
    }
    return items.slice(0, limitN);
  } catch (error) {
    console.error('[Firebase] Error getting audit log:', error);
    return [];
  }
}

// =====================================================================
//  Attendance Functions
// =====================================================================

/**
 * Auto-detect and record attendance (check-in or check-out) from QR scan
 */
export async function recordQRAttendance(userId, qrData = null) {
  console.log('[Firebase] Recording QR attendance for:', userId);
  try {
    // Fetch user profile for name/position/dept
    let userName = '', userPosition = '', userDept = '';
    try {
      const userDoc = await getDoc(doc(db, 'users', userId));
      if (userDoc.exists()) {
        const ud = userDoc.data();
        userName = ud.name || ud.email || '';
        userPosition = ud.position || '';
        userDept = ud.service || ud.department || '';
      }
    } catch {}
    // Also try to parse from qrData
    try {
      const parsed = JSON.parse(qrData || '{}');
      if (parsed.name && !userName) userName = parsed.name;
    } catch {}

    const today = new Date().toISOString().split('T')[0];
    const attendanceRef = doc(db, 'attendance', `${userId}_${today}`);
    const existingDoc = await getDoc(attendanceRef);
    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' });

    if (!existingDoc.exists()) {
      const workStartTime = new Date(`${today}T08:00:00`);
      const lateMinutes = Math.max(0, Math.floor((now - workStartTime) / (1000 * 60)));
      await setDoc(attendanceRef, {
        userId,
        userName,
        userPosition,
        userDept,
        date: today,
        checkIn: timeString,
        checkOut: null,
        workDuration: null,
        lateMinutes,
        status: 'in',
        qrData,
        createdAt: serverTimestamp()
      });
      return { success: true, type: 'in', time: timeString, userName, lateMinutes };
    } else {
      const data = existingDoc.data();
      if (!data.checkOut) {
        const checkInParts = (data.checkIn || '08:00').split(':');
        const checkInTime = new Date(`${today}T${checkInParts[0].padStart(2,'0')}:${(checkInParts[1]||'00').padStart(2,'0')}:00`);
        const workDuration = Math.max(0, Math.floor((now - checkInTime) / (1000 * 60)));
        await updateDoc(attendanceRef, {
          checkOut: timeString,
          workDuration,
          status: 'complete',
          updatedAt: serverTimestamp()
        });
        return { success: true, type: 'out', time: timeString, workDuration, userName: data.userName || userName };
      } else {
        return { success: false, error: 'already_complete', checkIn: data.checkIn, checkOut: data.checkOut };
      }
    }
  } catch (error) {
    console.error('[Firebase] Error recording QR attendance:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Record attendance (check-in or check-out)
 */
export async function recordAttendance(userId, type, qrData = null) {
  console.log('[Firebase] Recording attendance:', userId, type);
  try {
    const today = new Date().toISOString().split('T')[0];
    const attendanceRef = doc(db, 'attendance', `${userId}_${today}`);
    const existingDoc = await getDoc(attendanceRef);
    
    const now = new Date();
    const timeString = now.toLocaleTimeString('ar-DZ', { hour: '2-digit', minute: '2-digit' });
    
    if (existingDoc.exists()) {
      // Update existing record (check-out)
      const data = existingDoc.data();
      if (type === 'out' && !data.checkOut) {
        const checkInTime = data.checkIn ? new Date(`${today}T${data.checkIn}`) : now;
        const workDuration = Math.floor((now - checkInTime) / (1000 * 60)); // in minutes
        
        await updateDoc(attendanceRef, {
          checkOut: timeString,
          workDuration,
          updatedAt: serverTimestamp()
        });
      }
    } else {
      // Create new record (check-in)
      const workStartTime = new Date(`${today}T08:00:00`);
      const lateMinutes = Math.max(0, Math.floor((now - workStartTime) / (1000 * 60)));
      
      await setDoc(attendanceRef, {
        userId,
        date: today,
        checkIn: timeString,
        checkOut: null,
        workDuration: null,
        lateMinutes,
        qrData,
        createdAt: serverTimestamp()
      });
    }
    
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error recording attendance:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get attendance records for a user
 */
export async function getUserAttendance(userId, startDate = null, endDate = null) {
  console.log('[Firebase] Getting attendance for user:', userId);
  try {
    const q = query(
      collection(db, 'attendance'),
      where('userId', '==', userId)
    );
    const snapshot = await getDocs(q);
    const records = [];
    snapshot.forEach(doc => {
      records.push({ id: doc.id, ...doc.data() });
    });
    records.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    return records;
  } catch (error) {
    console.error('[Firebase] Error getting attendance:', error);
    return [];
  }
}

/**
 * Get all attendance records (for admin)
 */
export async function getAllAttendance(filterDate = null, filterService = null) {
  console.log('[Firebase] Getting all attendance');
  try {
    const q = query(collection(db, 'attendance'));
    const snapshot = await getDocs(q);
    const records = [];
    snapshot.forEach(doc => {
      records.push({ id: doc.id, ...doc.data() });
    });
    records.sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    return records;
  } catch (error) {
    console.error('[Firebase] Error getting all attendance:', error);
    return [];
  }
}

// =====================================================================
//  Messages Functions
// =====================================================================

/**
 * Send a message
 */
export async function sendMessage(fromUserId, toUserId, text, fromUserName, fromUserService, fromUserPhoto = '') {
  console.log('[Firebase] Sending message from:', fromUserId, 'to:', toUserId);
  try {
    const chatId = [fromUserId, toUserId].sort().join('_');
    await addDoc(collection(db, 'messages'), {
      chatId,
      fromUserId,
      toUserId,
      fromUserName: fromUserName || '',
      fromUserService: fromUserService || '',
      fromUserPhoto: fromUserPhoto || '',
      text,
      read: false,
      createdAt: serverTimestamp()
    });
    // Auto-unhide: when a non-admin user sends to admin, restore their visibility
    if (fromUserId !== 'admin' && toUserId === 'admin') {
      unhideConversation(fromUserId).catch(() => {});
    }
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error sending message:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get messages for a chat
 */
export async function getChatMessages(userId1, userId2) {
  console.log('[Firebase] Getting messages between:', userId1, userId2);
  try {
    const chatId = [userId1, userId2].sort().join('_');
    const q = query(
      collection(db, 'messages'),
      where('chatId', '==', chatId)
    );
    const snapshot = await getDocs(q);
    const messages = [];
    snapshot.forEach(doc => {
      messages.push({ id: doc.id, ...doc.data() });
    });
    messages.sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
    return messages;
  } catch (error) {
    console.error('[Firebase] Error getting messages:', error);
    return [];
  }
}

/**
 * Listen to messages in real-time
 */
export function onMessagesUpdate(userId1, userId2, callback) {
  const chatId = [userId1, userId2].sort().join('_');
  const q = query(
    collection(db, 'messages'),
    where('chatId', '==', chatId)
  );
  return onSnapshot(q, (snapshot) => {
    const messages = [];
    snapshot.forEach(doc => {
      messages.push({ id: doc.id, ...doc.data() });
    });
    messages.sort((a, b) => (a.createdAt?.seconds || 0) - (b.createdAt?.seconds || 0));
    callback(messages);
  }, (error) => {
    console.error('[Firebase] Messages listener error:', error);
    callback([]);
  });
}

// =====================================================================
//  Notifications Functions
// =====================================================================

/**
 * Add a notification
 */
export async function addNotification(userId, notification) {
  console.log('[Firebase] Adding notification for:', userId);
  try {
    await addDoc(collection(db, 'notifications'), {
      userId,
      ...notification,
      read: false,
      createdAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error adding notification:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get notifications for a user
 */
export async function getUserNotifications(userId) {
  console.log('[Firebase] Getting notifications for:', userId);
  try {
    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', userId)
    );
    const snapshot = await getDocs(q);
    const notifications = [];
    snapshot.forEach(doc => {
      notifications.push({ id: doc.id, ...doc.data() });
    });
    notifications.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    return notifications;
  } catch (error) {
    console.error('[Firebase] Error getting notifications:', error);
    return [];
  }
}

/**
 * Mark notifications as read
 */
export async function markNotificationsRead(userId) {
  console.log('[Firebase] Marking notifications as read for:', userId);
  try {
    const q = query(
      collection(db, 'notifications'),
      where('userId', '==', userId),
      where('read', '==', false)
    );
    
    const snapshot = await getDocs(q);
    const updates = [];
    snapshot.forEach(doc => {
      updates.push(updateDoc(doc.ref, { read: true }));
    });
    
    await Promise.all(updates);
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error marking notifications:', error);
    return { success: false, error: error.message };
  }
}

// =====================================================================
//  Storage Functions
// =====================================================================

/**
 * Upload a file to Firebase Storage
 */
export async function uploadFile(path, file) {
  console.log('[Firebase] Uploading file to:', path);
  try {
    const storageRef = ref(storage, path);
    // Add 20s timeout to avoid hanging on retry-limit-exceeded
    const uploadPromise = uploadBytes(storageRef, file);
    const timeoutPromise = new Promise((_, reject) =>
      setTimeout(() => reject(new Error('storage/timeout')), 20000)
    );
    await Promise.race([uploadPromise, timeoutPromise]);
    const url = await getDownloadURL(storageRef);
    console.log('[Firebase] File uploaded, URL:', url);
    return { success: true, url };
  } catch (error) {
    console.error('[Firebase] Error uploading file:', error.message);
    return { success: false, error: error.message };
  }
}

/**
 * Delete a file from Firebase Storage
 */
export async function deleteFile(path) {
  console.log('[Firebase] Deleting file:', path);
  try {
    const storageRef = ref(storage, path);
    await deleteObject(storageRef);
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error deleting file:', error);
    return { success: false, error: error.message };
  }
}

// =====================================================================
//  Archive Functions
// =====================================================================

/**
 * Get archived items
 */
export async function getArchive(filterService = null) {
  console.log('[Firebase] Getting archive');
  try {
    let q;
    if (filterService && filterService !== 'all') {
      q = query(collection(db, 'archive'), where('userService', '==', filterService));
    } else {
      q = query(collection(db, 'archive'));
    }
    const snapshot = await getDocs(q);
    const items = [];
    snapshot.forEach(doc => {
      items.push({ id: doc.id, ...doc.data() });
    });
    items.sort((a, b) => (b.archivedAt?.seconds || 0) - (a.archivedAt?.seconds || 0));
    return items;
  } catch (error) {
    console.error('[Firebase] Error getting archive:', error);
    return [];
  }
}

// =====================================================================
//  Training/Learning Functions
// =====================================================================

/**
 * Get all training videos
 */
export async function getTrainingVideos() {
  console.log('[Firebase] Getting training videos');
  try {
    const snapshot = await getDocs(collection(db, 'training'));
    const videos = [];
    snapshot.forEach(doc => {
      videos.push({ id: doc.id, ...doc.data() });
    });
    videos.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    return videos;
  } catch (error) {
    console.error('[Firebase] Error getting training videos:', error);
    return [];
  }
}

/**
 * Add a training video (admin only)
 */
export async function addTrainingVideo(videoData) {
  console.log('[Firebase] Adding training video:', videoData);
  try {
    const docRef = await addDoc(collection(db, 'training'), {
      ...videoData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('[Firebase] Error adding training video:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Update a training video (admin only)
 */
export async function updateTrainingVideo(videoId, videoData) {
  console.log('[Firebase] Updating training video:', videoId);
  try {
    await updateDoc(doc(db, 'training', videoId), {
      ...videoData,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error updating training video:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Delete a training video (admin only)
 */
export async function deleteTrainingVideo(videoId) {
  console.log('[Firebase] Deleting training video:', videoId);
  try {
    await deleteDoc(doc(db, 'training', videoId));
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error deleting training video:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get a single training video by ID
 */
export async function getTrainingVideoById(videoId) {
  console.log('[Firebase] Getting training video:', videoId);
  try {
    const videoDoc = await getDoc(doc(db, 'training', videoId));
    if (videoDoc.exists()) {
      return { id: videoDoc.id, ...videoDoc.data() };
    }
    return null;
  } catch (error) {
    console.error('[Firebase] Error getting training video:', error);
    return null;
  }
}

// =====================================================================
//  User Profile Functions
// =====================================================================

/**
 * Get user profile with full details from Firestore
 */
export async function getUserProfile(uid) {
  console.log('[Firebase] Getting user profile for:', uid);
  try {
    const userDoc = await getDoc(doc(db, 'users', uid));
    if (userDoc.exists()) {
      return { success: true, data: userDoc.data() };
    }
    return { success: false, error: 'User not found' };
  } catch (error) {
    console.error('[Firebase] Error getting user profile:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get all users (for admin)
 */
export async function getAllUsers() {
  console.log('[Firebase] Getting all users');
  try {
    const snapshot = await getDocs(collection(db, 'users'));
    const users = [];
    snapshot.forEach(doc => {
      users.push({ id: doc.id, ...doc.data() });
    });
    return users;
  } catch (error) {
    console.error('[Firebase] Error getting all users:', error);
    return [];
  }
}

/**
 * Edit a message text
 */
export async function editMessage(messageId, newText) {
  console.log('[Firebase] Editing message:', messageId);
  try {
    await updateDoc(doc(db, 'messages', messageId), {
      text: newText,
      edited: true,
      editedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error editing message:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Send a message with optional file attachment
 */
export async function sendMessageWithFile(fromUserId, toUserId, text, fromUserName, fromUserService, fromUserPhoto, fileData) {
  console.log('[Firebase] Sending message with file from:', fromUserId);
  try {
    const chatId = [fromUserId, toUserId].sort().join('_');
    await addDoc(collection(db, 'messages'), {
      chatId,
      fromUserId,
      toUserId,
      fromUserName: fromUserName || '',
      fromUserService: fromUserService || '',
      fromUserPhoto: fromUserPhoto || '',
      text: text || '',
      file: fileData || null,
      read: false,
      createdAt: serverTimestamp()
    });
    // Auto-unhide when user sends file to admin
    if (fromUserId !== 'admin' && toUserId === 'admin') {
      unhideConversation(fromUserId).catch(() => {});
    }
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error sending message with file:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Add a document (admin uploads)
 */
export async function addDocument(docData) {
  console.log('[Firebase] Adding document:', docData.title);
  try {
    const ref = await addDoc(collection(db, 'documents'), {
      ...docData,
      createdAt: serverTimestamp()
    });
    return { success: true, id: ref.id };
  } catch (error) {
    console.error('[Firebase] Error adding document:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get all documents (admin only)
 */
export async function getDocuments() {
  console.log('[Firebase] Getting documents');
  try {
    const snapshot = await getDocs(collection(db, 'documents'));
    const docs = [];
    snapshot.forEach(d => docs.push({ id: d.id, ...d.data() }));
    docs.sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    return docs;
  } catch (error) {
    console.error('[Firebase] Error getting documents:', error);
    return [];
  }
}

/**
 * Delete a document and its file
 */
export async function deleteDocument(docId, filePath) {
  console.log('[Firebase] Deleting document:', docId);
  try {
    await deleteDoc(doc(db, 'documents', docId));
    if (filePath) {
      try { await deleteFile(filePath); } catch {}
    }
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error deleting document:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Delete an attendance record (admin only)
 */
export async function deleteAttendance(recordId) {
  console.log('[Firebase] Deleting attendance record:', recordId);
  try {
    await deleteDoc(doc(db, 'attendance', recordId));
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error deleting attendance:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Search users by name (for document issuance)
 */
export async function searchUsers(nameQuery) {
  console.log('[Firebase] Searching users:', nameQuery);
  try {
    const snapshot = await getDocs(collection(db, 'users'));
    const results = [];
    snapshot.forEach(d => {
      const data = d.data();
      const name = (data.name || data.email || '').toLowerCase();
      if (name.includes(nameQuery.toLowerCase())) {
        results.push({ uid: d.id, ...data });
      }
    });
    return results.slice(0, 10);
  } catch (error) {
    console.error('[Firebase] Error searching users:', error);
    return [];
  }
}

/**
 * Delete a single notification
 */
export async function deleteNotification(notifId) {
  console.log('[Firebase] Deleting notification:', notifId);
  try {
    await deleteDoc(doc(db, 'notifications', notifId));
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error deleting notification:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Delete a message by ID
 */
export async function deleteMessage(messageId) {
  console.log('[Firebase] Deleting message:', messageId);
  try {
    await deleteDoc(doc(db, 'messages', messageId));
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error deleting message:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Get all unique chat users (for admin panel)
 */
export async function getAllChatUsers(serviceFilter = null) {
  console.log('[Firebase] Getting all chat users, filter:', serviceFilter);
  try {
    // Load messages, hidden list, AND all user profiles in parallel
    const [msgSnap, hiddenSnap, usersSnap] = await Promise.all([
      getDocs(collection(db, 'messages')),
      getDoc(doc(db, 'adminConfig', 'hiddenChats')).catch(() => null),
      getDocs(collection(db, 'users')).catch(() => null)
    ]);
    const hidden = hiddenSnap?.exists() ? (hiddenSnap.data().hidden || []) : [];

    // Build a profile lookup map from the users collection
    const profileMap = {};
    usersSnap?.forEach(d => {
      profileMap[d.id] = d.data();
    });

    const userMap = {};
    msgSnap.forEach(d => {
      const data = d.data();
      const uid = data.fromUserId && data.fromUserId !== 'admin' ? data.fromUserId
                : data.toUserId && data.toUserId !== 'admin' ? data.toUserId
                : null;
      if (!uid) return;

      // Always prefer live profile data over stale message metadata
      const profile = profileMap[uid] || {};
      const nameFromMsg = data.fromUserId !== 'admin' ? data.fromUserName : data.toUserName;

      if (!userMap[uid]) {
        userMap[uid] = {
          uid,
          name: profile.name || nameFromMsg || uid,
          service: profile.service || (data.fromUserId !== 'admin' ? data.fromUserService : '') || '',
          photo: profile.photoURL || (data.fromUserId !== 'admin' ? data.fromUserPhoto : '') || '',
          position: profile.position || '',
          lastMsg: data.text || (data.file ? '📎 ملف' : ''),
          lastAt: data.createdAt,
          unread: 0
        };
      } else {
        const existing = userMap[uid];
        // Always keep profile data fresh
        userMap[uid].name = profile.name || existing.name;
        userMap[uid].service = profile.service || existing.service;
        userMap[uid].photo = profile.photoURL || existing.photo;
        userMap[uid].position = profile.position || existing.position;
        // Track latest message
        if ((data.createdAt?.seconds || 0) > (existing.lastAt?.seconds || 0)) {
          userMap[uid].lastMsg = data.text || (data.file ? '📎 ملف' : '');
          userMap[uid].lastAt = data.createdAt;
        }
      }
    });

    let result = Object.values(userMap)
      .filter(u => !hidden.includes(u.uid));
    // Apply service filter if set
    if (serviceFilter && serviceFilter !== 'all') {
      result = result.filter(u => u.service === serviceFilter);
    }
    return result.sort((a, b) => (b.lastAt?.seconds || 0) - (a.lastAt?.seconds || 0));
  } catch (error) {
    console.error('[Firebase] Error getting chat users:', error);
    return [];
  }
}

/**
 * Hide a conversation from the admin panel only.
 * Does NOT delete messages — the user can still see their side.
 * When the user sends a new message, call unhideConversation() to restore it.
 */
export async function deleteConversation(userId) {
  console.log('[Firebase] Hiding conversation (admin-side):', userId);
  try {
    const ref = doc(db, 'adminConfig', 'hiddenChats');
    const snap = await getDoc(ref).catch(() => null);
    const current = snap?.exists() ? (snap.data().hidden || []) : [];
    const updated = current.includes(userId) ? current : [...current, userId];
    await setDoc(ref, { hidden: updated }, { merge: true });
    return { success: true };
  } catch (error) {
    console.error('[Firebase] Error hiding conversation:', error);
    return { success: false, error: error.message };
  }
}

/**
 * Restore a hidden conversation back to the admin panel.
 */
export async function unhideConversation(userId) {
  try {
    const ref = doc(db, 'adminConfig', 'hiddenChats');
    const snap = await getDoc(ref).catch(() => null);
    if (snap?.exists()) {
      const updated = (snap.data().hidden || []).filter(id => id !== userId);
      await setDoc(ref, { hidden: updated }, { merge: true });
    }
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
}

/**
 * Real-time listener for admin chat sidebar.
 * Fires callback with sorted user list whenever messages change.
 * Automatically unhides conversations that received new messages.
 * @param {string|null} serviceFilter - filter by service (null = show all)
 * @param {Function} callback - called with array of user objects
 * @returns {Function} unsubscribe function
 */
export function onAdminChatUsersUpdate(serviceFilter, callback) {
  let profileCache = null; // null = not yet loaded
  let hiddenList = [];
  let pendingSnapshot = null;

  // Build the user list from a Firestore messages snapshot
  function buildUserList(snapshot) {
    const userMap = {};
    snapshot.forEach(d => {
      const data = d.data();
      // Determine which side is the non-admin user
      const uid = data.fromUserId && data.fromUserId !== 'admin'
        ? data.fromUserId
        : data.toUserId && data.toUserId !== 'admin'
          ? data.toUserId
          : null;
      if (!uid) return;
      const profile = (profileCache || {})[uid] || {};
      const lastText = data.text || (data.file ? '📎 ملف' : '');
      if (!userMap[uid]) {
        userMap[uid] = {
          uid,
          name: profile.name || data.fromUserName || uid,
          service: profile.service || data.fromUserService || '',
          photo: profile.photoURL || data.fromUserPhoto || '',
          position: profile.position || '',
          lastMsg: lastText,
          lastAt: data.createdAt
        };
      } else {
        // Always prefer fresh profile data
        if (profile.name)     userMap[uid].name     = profile.name;
        if (profile.service)  userMap[uid].service  = profile.service;
        if (profile.photoURL) userMap[uid].photo     = profile.photoURL;
        if (profile.position) userMap[uid].position  = profile.position;
        // Keep the latest message
        const newSec = data.createdAt?.seconds || 0;
        const curSec = userMap[uid].lastAt?.seconds || 0;
        if (newSec > curSec) {
          userMap[uid].lastMsg = lastText;
          userMap[uid].lastAt  = data.createdAt;
        }
      }
    });

    let result = Object.values(userMap).filter(u => !hiddenList.includes(u.uid));
    if (serviceFilter && serviceFilter !== 'all') {
      result = result.filter(u => u.service === serviceFilter);
    }
    result.sort((a, b) => (b.lastAt?.seconds || 0) - (a.lastAt?.seconds || 0));
    callback(result);
  }

  // Load profiles + hidden list, then process any buffered snapshot
  Promise.all([
    getDocs(collection(db, 'users')).catch(() => null),
    getDoc(doc(db, 'adminConfig', 'hiddenChats')).catch(() => null)
  ]).then(([usersSnap, hiddenSnap]) => {
    profileCache = {};
    usersSnap?.forEach(d => { profileCache[d.id] = d.data(); });
    hiddenList = hiddenSnap?.exists() ? (hiddenSnap.data().hidden || []) : [];
    if (pendingSnapshot) {
      buildUserList(pendingSnapshot);
      pendingSnapshot = null;
    }
  });

  // Real-time messages listener
  return onSnapshot(collection(db, 'messages'), (snapshot) => {
    if (profileCache === null) {
      // Profiles not ready yet — buffer the snapshot
      pendingSnapshot = snapshot;
    } else {
      buildUserList(snapshot);
    }
  }, (err) => {
    console.error('[Firebase] onAdminChatUsersUpdate error:', err);
    callback([]);
  });
}

// Export Firebase instances for direct use if needed
export { app, auth, db, storage, serverTimestamp, Timestamp };
