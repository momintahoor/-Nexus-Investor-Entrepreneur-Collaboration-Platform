import { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { io } from 'socket.io-client';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

export default function VideoCall() {
  const [params] = useSearchParams();
  const roomId = params.get('room') || `room-${Date.now()}`;
  const localVideo = useRef(null);
  const remoteVideo = useRef(null);
  const pcRef = useRef(null);
  const socketRef = useRef(null);
  const [cameraOn, setCameraOn] = useState(true);
  const [micOn, setMicOn] = useState(true);
  const [connected, setConnected] = useState(false);
  const streamRef = useRef(null);

  useEffect(() => {
    const token = localStorage.getItem('accessToken');
    const socket = io(SOCKET_URL, { auth: { token } });
    socketRef.current = socket;

    const setup = async () => {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
      streamRef.current = stream;
      if (localVideo.current) localVideo.current.srcObject = stream;

      const pc = new RTCPeerConnection({ iceServers: [{ urls: 'stun:stun.l.google.com:19302' }] });
      pcRef.current = pc;
      stream.getTracks().forEach((track) => pc.addTrack(track, stream));

      pc.ontrack = (event) => {
        if (remoteVideo.current) remoteVideo.current.srcObject = event.streams[0];
      };

      pc.onicecandidate = (event) => {
        if (event.candidate) socket.emit('ice-candidate', { roomId, candidate: event.candidate });
      };

      socket.emit('join-room', { roomId }, async () => {
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);
        socket.emit('offer', { roomId, offer });
        setConnected(true);
      });

      socket.on('offer', async ({ offer }) => {
        await pc.setRemoteDescription(offer);
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);
        socket.emit('answer', { roomId, answer });
      });

      socket.on('answer', async ({ answer }) => pc.setRemoteDescription(answer));
      socket.on('ice-candidate', async ({ candidate }) => {
        if (candidate) await pc.addIceCandidate(candidate);
      });
    };

    setup();

    return () => {
      streamRef.current?.getTracks().forEach((t) => t.stop());
      pcRef.current?.close();
      socket.disconnect();
    };
  }, [roomId]);

  const toggleCamera = () => {
    streamRef.current?.getVideoTracks().forEach((t) => { t.enabled = !cameraOn; });
    setCameraOn(!cameraOn);
    socketRef.current?.emit('toggle-camera', { roomId, enabled: !cameraOn });
  };

  const toggleMic = () => {
    streamRef.current?.getAudioTracks().forEach((t) => { t.enabled = !micOn; });
    setMicOn(!micOn);
    socketRef.current?.emit('toggle-microphone', { roomId, enabled: !micOn });
  };

  const endCall = () => {
    socketRef.current?.emit('end-call', { roomId });
    streamRef.current?.getTracks().forEach((t) => t.stop());
    window.history.back();
  };

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Video Call</h1>
      <Card>
        <p className="text-sm text-gray-600 mb-4">Room: {roomId} {connected && '• Connected'}</p>
        <div className="grid md:grid-cols-2 gap-4">
          <video ref={localVideo} autoPlay muted playsInline className="w-full rounded-lg bg-gray-900 aspect-video" />
          <video ref={remoteVideo} autoPlay playsInline className="w-full rounded-lg bg-gray-900 aspect-video" />
        </div>
        <div className="flex justify-center gap-4 mt-6">
          <Button variant={cameraOn ? 'primary' : 'outline'} onClick={toggleCamera}>{cameraOn ? 'Camera On' : 'Camera Off'}</Button>
          <Button variant={micOn ? 'primary' : 'outline'} onClick={toggleMic}>{micOn ? 'Mic On' : 'Mic Off'}</Button>
          <Button variant="danger" onClick={endCall}>End Call</Button>
        </div>
      </Card>
    </div>
  );
}
