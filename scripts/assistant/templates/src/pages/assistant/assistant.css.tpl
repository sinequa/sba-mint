.spinner-grow .visually-hidden {
  visibility: hidden;
}

.spinner-grow {
  width: 16px;
  height: 16px;
  border: 3px solid;
  border-color: var(--color-primary);
  border-bottom-color: transparent;
  border-radius: 50%;
  display: inline-block;
  box-sizing: border-box;
  animation: rotation 1s linear infinite;
}

@keyframes rotation {
  0% {
    transform: rotate(0deg);
  }
  100% {
    transform: rotate(360deg);
  }
}

.user-avatar {
  display: block;
  height: var(--sq-size, 24px);
  width: var(--sq-size, 24px);
  background: round;
  border-radius: 50%;
  background-image: var(--user-avatar);
}
